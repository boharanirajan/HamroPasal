const productModel = require("../../models/ProductModel");

const filterProductController = async (req, res) => {
  try {
    const categoryList = req.body.category || [];

     // Validate that categoryList is an array
    if (!Array.isArray(categoryList)) {
      return res.status(400).json({
        message: "Invalid category format",
        error: true,
        success: false
      });
    }

    //    If no category is selected, fetch all products
    if (categoryList.length === 0) {
      const allProducts = await productModel.find({});
      return res.json({
        message: "All products fetched",
        data: allProducts,
        error: false,
        success: true
      });
    }
// Fetch products whose category matches any value in categoryList
    const products = await productModel.find({
      category: { $in: categoryList }
    });

    res.json({
      message: "Products fetched successfully",
      data: products,
      error: false,
      success: true
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({
      message: "Server error",
      error: true,
      success: false
    });
  }
};

module.exports = filterProductController;