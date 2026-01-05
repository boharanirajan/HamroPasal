const AddToCartProductModel = require("../../models/CartProduct");

const countAddToCartProduct = async (req, res) => {
  try {
    const userId = req.userId;
// Count total cart documents(items) belonging to the user
    const count = await AddToCartProductModel.countDocuments({
      userId: userId,
    });

    res.json({
      data: {
        count: count,
      },
      message: "Ok",
      success: true,
      error: false,
    });
  } catch (error) {
    res.json({
      message: error.message || error,
      error: true,
      success: false,
    });
  }
};

module.exports = countAddToCartProduct;
