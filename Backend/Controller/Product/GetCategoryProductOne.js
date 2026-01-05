const productModel = require("../../models/ProductModel");

const getCategoryProduct = async (req, res) => {
    try {
        // Get distinct categories
        const categories = await productModel.distinct("category");

       // console.log("Categories:", categories);

        // Array to store one product from each category
        const productCategory = [];

        for (const category of categories) {
            //  Find one product in this category
            const product = await productModel.findOne({ category });
           // If a product exists, add it to the array
            if (product) {
                productCategory.push(product);
            }
        }

        res.status(200).json({
            message: "Category products fetched successfully",
            data: productCategory,
            error: false,
            success: true
        });
    } catch (err) {
        res.status(400).json({
            message: err.message || err,
            error: true,
            success: false
        });
    }
};

module.exports = getCategoryProduct;
