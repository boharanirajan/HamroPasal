const userModel = require("../models/UserModel");

const uploadProductPermission = async (userId) => {
    try {
        const user = await userModel.findById(userId); 

        if (user.role !== "ADMIN") { 
            return false;
        }
        return true;

    } catch (error) {
        console.error("Error checking permission:", error);
        return false;
    }
};

module.exports = uploadProductPermission;
