
const axios = require("axios");
const Order = require("../../models/orderModel");
const Payment = require("../../models/paymentModel");
const User = require("../../models/UserModel");
const AddToCartProductModel = require("../../models/CartProduct");

//  POST /api/payment/checkout (Khalti payment initiation)
exports.checkout = async (req, res) => {
  try {
    const { cartItems } = req.body;
    const userId = req.userId;

    // Check for missing data
    if (!userId || !cartItems || cartItems.length === 0) {
      return res.status(400).json({ success: false, message: "Invalid checkout request" });
    }

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    // Calculate total amount
    const totalAmount = cartItems.reduce(
      (total, item) => total + item.quantity * item.productId.sellingPrice,
      0
    );

    // Create Order in DB
    const order = await Order.create({
      user: userId,
      cartItems: cartItems.map((item) => ({
        productId: item.productId._id,
        quantity: item.quantity,
        price: item.productId.sellingPrice,
        productName: item.productId.productName,
        productImage: item.productId.productImage,
      })),
      totalAmount,
      paymentMethod: "khalti",
      paymentStatus: "pending",
    });

    // Prepare Khalti payload
    const payload = {
      return_url: `${process.env.FRONTEND_URL}/success?order_id=${order._id}`,
      cancel_url: `${process.env.FRONTEND_URL}/cancel?order_id=${order._id}`,
      website_url: process.env.FRONTEND_URL,
      amount: totalAmount * 100, // Khalti expects paisa
      purchase_order_id: order._id.toString(),
      purchase_order_name: `Order_${order._id}`,
      customer_info: {
        name: user.name,
        email: user.email,
      },
    };

    // Send to Khalti
    const response = await axios.post(
      `${process.env.KHALTI_GATEWAY_URL}/api/v2/epayment/initiate/`,
      payload,
      {
        headers: {
          Authorization: `Key ${process.env.KHALTI_SECRET_KEY}`,
        },
      }
    );

    // Store Khalti pidx in DB
    await Payment.create({
      orderId: order._id,
      pidx: response.data.pidx,
      amount: totalAmount,
      status: "initiated",
    });

    order.pidx = response.data.pidx;
    await order.save();

    res.json({
      success: true,
      paymentUrl: response.data.payment_url,
    });
  } catch (error) {
    console.error("Checkout error:", error.response?.data || error.message);
    res.status(500).json({ success: false, message: "Payment initiation failed" });
  }
};

//  GET /api/payment/verify-payment?order_id=...
exports.verifyPayment = async (req, res) => {
  try {
    const orderId = req.query.order_id;

    const order = await Order.findById(orderId)
      .populate("user")
      .populate("cartItems.productId");

    if (!order) {
      return res.status(404).json({ success: false, message: "Order not found" });
    }

    if (order.paymentStatus === "pending") {
      const payment = await Payment.findOne({ orderId: order._id });

      if (payment?.pidx) {
        try {
            // Call Khalti API
          const lookupRes = await axios.post(
            `${process.env.KHALTI_GATEWAY_URL}/api/v2/epayment/lookup/`,
            { pidx: payment.pidx },
            {
              headers: {
                Authorization: `Key ${process.env.KHALTI_SECRET_KEY}`,
                "Content-Type": "application/json",
              },
            }
          );

          const khaltiData = lookupRes.data;
          const newStatus = khaltiData.status === "Completed" ? "completed" : "failed";

          // Update order
          order.paymentStatus = newStatus;
          if (khaltiData.transaction_id) {
            order.transactionId = khaltiData.transaction_id;
          }
          await order.save();

          // Update payment info
          payment.status = khaltiData.status;
          payment.transactionId = khaltiData.transaction_id;
          payment.khaltiResponse = khaltiData;
          await payment.save();

            
              // Delete cart items only if payment is completed
          if (khaltiData.status === "Completed") {
            await AddToCartProductModel.deleteMany({ userId: order.user._id });
          }


        } catch (err) {
          console.error("Verification error:", err.response?.data || err.message);
          return res.status(500).json({
            success: false,
            message: "Payment verification failed",
            error: err.response?.data || err.message,
          });
        }
      }
    }

    res.json({ success: true, order });
  } catch (error) {
    console.error("Verification error:", error.message || error);
    res.status(500).json({ success: false, message: "Payment verification failed" });
  }
};
