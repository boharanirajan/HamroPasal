const productModel = require("../../models/ProductModel");

const SearchProduct = async (req, res) => {
  try {
    const query = req.query.q || ""; // get query string
    const regex = new RegExp(query, 'i'); // case-insensitive search

    // If query is a number, search sellingPrice as well
    const priceQuery = isNaN(Number(query)) ? null : Number(query);

    const product = await productModel.find({
      $or: [
        { productName: regex },
        { category: regex },
        ...(priceQuery !== null ? [{ sellingPrice: priceQuery }] : [])
      ]
    });

    res.json({
      data: product,
      message: "Search product list",
      error: false,
      success: true
    });
  } catch (err) {
    res.json({
      message: err.message || err,
      error: true,
      success: false
    });
  }
};

module.exports = SearchProduct;
