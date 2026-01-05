const AddToCartProductModel = require("../../models/CartProduct");
const mongoose = require("mongoose");

const UpdateAddToCart = async (req, res) => {
    try {
        const currentUserId = req.userId;
        const addToCartProductId = req.body._id;
        const qty = req.body.quantity;

        // Validate input ID format
        if (!mongoose.Types.ObjectId.isValid(addToCartProductId)) {
            return res.status(400).json({
                message: "Invalid product ID format",
                error: true,
                success: false
            });
        }

        // Validate quantity if provided
        if (qty !== undefined && (isNaN(qty) || qty < 0)) {
            return res.status(400).json({
                message: "Quantity must be a non-negative number",
                error: true,
                success: false
            });
        }

        // Prepare update operation
        const updateData = {};
        if (qty !== undefined) updateData.quantity = qty;

        // Update with user permission check
        const updateResult = await AddToCartProductModel.updateOne(
            { 
                _id: addToCartProductId,
                userId: currentUserId  // Ensure user owns the cart item
            },
            { $set: updateData }  // Safe update using $set operator
        );

        // Handle update results - FIXED LOGIC
        if (updateResult.matchedCount === 0) {
            return res.status(404).json({
                message: "Cart item not found or access denied",
                error: true,  // Changed to true
                success: false,  // Changed to false
                data: updateResult
            });
        }

        // Handle successful update
        res.json({
            message: updateResult.modifiedCount > 0 
                ? "Product quantity updated successfully" 
                : "Quantity unchanged (new value same as current)",
            data: updateResult,
            success: true,
            error: false
        });

    } catch (err) {
        res.status(500).json({
            message: err.message || "Internal server error",
            error: true,
            success: false
        });
    }
};

module.exports = UpdateAddToCart;