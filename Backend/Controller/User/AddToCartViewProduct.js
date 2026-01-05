const AddToCartProductModel = require("../../models/CartProduct");

const AddToCartViewProduct = async (req, res) => {
  try {
    const CurrentUser = req.userId; 

    const allProduct = await AddToCartProductModel.find({
      userId: CurrentUser
    }).populate("productId"); // fetch the product Id form products model

    res.json({
      data: allProduct,
      success: true,
      error: false,
    });
  } catch (err) {
    res.json({
      message: err.message || err,
      error: true,
      success: false,
    });
  }
};
module.exports=AddToCartViewProduct;
