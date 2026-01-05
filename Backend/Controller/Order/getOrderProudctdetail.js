const orderModel = require("../../models/OrderModel");

const OrderController = async (req, res) => {
  try {
    const currentUserId = req.userId;

    const orderList = await orderModel
      .find({ user: currentUserId })
      .populate("user", "name email")               // Get only name & email of user
      .populate("cartItems.productId")              // Populate product details
      .sort({ createdAt: -1 });                     // Sort: newest first

    return res.status(200).json({
      data: orderList,
      message: "Order list fetched successfully",
      success: true,
    });
  } catch (error) {
    console.error("Order fetch error:", error.message);
    return res.status(500).json({
      success: false,
      message: "Failed to fetch orders",
      error: error.message,
    });
  }
};

module.exports = OrderController;
