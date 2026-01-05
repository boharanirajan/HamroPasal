const productModel = require("../../models/ProductModel");

const getCategoryWiseProduct = async (req, res) => {
    try {
         //    Get category from request body or query parameters
        const { category } = req?.body || req?.query;

        const product = await productModel.find({ category });

        res.json({
            data: product,
            message: 'Product fetched successfully',
            success: true,
            error: false
        });
    } catch (err) {
        res.status(400).json({
            message: err.message || err,
            error: true,
            success: false
        });
    }
};

module.exports = getCategoryWiseProduct;
