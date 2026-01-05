const uploadProductPermission = require("../../Helper/Permission");
const productModel = require("../../models/ProductModel");

async function UploadProductController(req, res) {
    try {
      // Check whether the user has permission to upload product
        const sessionUserId=req.userId;
        if(!uploadProductPermission(sessionUserId)){
             throw new Error("Premission denied ")
        }

        
        const uploadProduct = new productModel(req.body);
        const saveProduct = await uploadProduct.save();

        res.status(201).json({
            message: "Product uploaded successfully",
            error: false,
            success: true,
            data: saveProduct
        });
    } catch (err) {
        res.status(400).json({
            message: err.message || err,
            error: true,
            success: false
        });
    }
}

module.exports = UploadProductController;
