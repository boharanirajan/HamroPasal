const userModel = require("../../models/UserModel");

async function DeleteOneGeneralUser(req, res) {
    try {
        const { id } = req.params;

        // Check and delete user by ID and role GENERAL
        const deletedUser = await userModel.findOneAndDelete({ _id: id, role: "GENERAL" });

        if (!deletedUser) {
            return res.status(404).json({
                message: "No GENERAL user found with the provided ID.",
                success: false,
                error: true
            });
        }

        res.status(200).json({
            message: `User with email ${deletedUser.email} deleted successfully.`,
            success: true,
            error: false,
            data: deletedUser
        });
    } catch (err) {
        res.status(500).json({
            message: "Failed to delete GENERAL user.",
            error: true,
            success: false,
            details: err.message
        });
    }
}

module.exports = DeleteOneGeneralUser;
