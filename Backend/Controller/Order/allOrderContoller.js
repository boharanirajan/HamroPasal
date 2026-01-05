
const orderModel = require("../../models/OrderModel");
const userModel = require("../../models/UserModel");

const allOrderController = async (req, res) => {
  try {
    const userId = req.userId;
    const user = await userModel.findById(userId);

    //  Role check
    if (user.role !== 'ADMIN') {
      return res.status(403).json({
        message: 'Access denied: Only admins can view all orders',
        success: false
      });
    }

    //  Fetch all orders with user name/email and full product info
    const allOrders = await orderModel.find()
      .populate("user", "name email")
      .populate("cartItems.productId")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      message: allOrders,
      success: true
    });

  } catch (err) {
    
    return res.status(500).json({
      message: "Server error while fetching orders",
      success: false,
      error: err.message
    });
  }
};

module.exports = allOrderController;
