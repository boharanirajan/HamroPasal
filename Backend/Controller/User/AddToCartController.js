const  AddToCartProductModel  = require("../../models/CartProduct");


const AddToCartController = async (req, res) => {
  try {
    const { productId } = req.body;
    const currentUser = req.userId;

    // Basic input validation
    if (!productId || !currentUser) {
      return res.status(400).json({
        message: "Product ID and User ID are required",
        success: false,
        error: true,
      });
    }

    // Check if product already exists in cart for the user
    const isProductAvailable = await AddToCartProductModel.findOne({
      productId,
      userId: currentUser,
    });

    if (isProductAvailable) {
      return res.status(409).json({
        message: "Product already exists in cart",
        success: false,
        error: true,
      });
    }

    // Prepare and save new product
    const newAddToCart = new AddToCartProductModel({
      productId,
      quantity: 1,
      userId: currentUser,
    });

    const saveProduct = await newAddToCart.save();

    res.status(201).json({
      data: saveProduct,
      message: "Product added to cart",
      success: true,
      error: false,
    });
  } catch (err) {
    res.status(500).json({
      message: err?.message || "Internal server error",
      error: true,
      success: false,
    });
  }
};

module.exports = AddToCartController;
