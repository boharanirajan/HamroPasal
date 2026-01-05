const uploadProductPermission = require("../../Helper/Permission");
const productModel = require("../../models/ProductModel");

async function UpdateProductController(req, res) {
    try {
        if (!uploadProductPermission(req.userId)) {
            throw new Error("Permission denied");
        }
    // Extract product ID and remaining updated fields from request body
        const { _id, ...resBody } = req.body;

        const updateProduct = await productModel.findByIdAndUpdate(_id, resBody, { new: true });

        if (updateProduct) {
            res.json({
                message: "Product updated successfully",
                data: updateProduct,
                success: true,
                error: false
            });
        }
        
    } catch (err) {
        res.status(400).json({
            message: err.message || err,
            error: true,
            success: false
        });
    }
}

module.exports = UpdateProductController;
