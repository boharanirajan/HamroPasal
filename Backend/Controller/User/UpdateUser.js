
const userModel = require("../../models/UserModel");

async function updateUser(req, res) {
    try {
        const { userId, role } = req.body; // Destructure userId from body

        // Validate required fields
        if (!userId || !role) {
            return res.status(400).json({
                message: "User ID and role are required",
                error: true,
                success: false
            });
        }

        const updatedUser = await userModel.findByIdAndUpdate(
            userId, 
            { role }, 
            { new: true }
        );

        // Handle user not found
        if (!updatedUser) {
            return res.status(404).json({
                message: "User not found",
                error: true,
                success: false
            });
        }

        res.json({
            data: updatedUser,
            message: "User updated successfully",
            success: true,
            error: false,
        });
    } catch (err) {
        res.status(500).json({
            message: err.message || "Server error",
            error: true,
            success: false,
        });
    }
}

module.exports = updateUser;