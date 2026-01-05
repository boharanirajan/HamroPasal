const productModel = require("../../models/ProductModel");

const GetProduController = async (req, res) => {
    try {
        // Fetch all products in descending order by created date (newest first)
        const allProduct = await productModel.find().sort({ createdAt: -1 }); 
        res.json({
            message: "All product",
            success: true,
            error: false,
            data: allProduct
        });
    } catch (err) {
        res.status(400).json({
            message: err.message || err,
            error: true,
            success: false
        });
    }
}

module.exports = GetProduController;
