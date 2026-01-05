const AddToCartProductModel = require("../../models/CartProduct");

const DeleteAddToCartProduct = async (req, res) => {
  try {
    const currentUserId = req.userId;
    const addToProductId = req.body._id;

    // Ensure the product belongs to the current user before deleting
    const deleteResult = await AddToCartProductModel.deleteOne({
      _id: addToProductId,
      userId: currentUserId
    });

    if (deleteResult.deletedCount === 0) {
      return res.json({
        message: "Product not found or not authorized to delete",
        success: false,
        error: true,
      });
    }

    res.json({
      message: "Product deleted from cart",
      success: true,
      error: false,
      data: deleteResult,
    });

  } catch (err) {
    res.json({
      message: err?.message || err,
      error: true,
      success: false,
    });
  }
};

module.exports = DeleteAddToCartProduct;
