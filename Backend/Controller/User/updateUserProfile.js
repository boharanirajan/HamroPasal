const userModel = require("../../models/UserModel");

const updateUserProfile = async (req, res) => {
  const userId = req.userId; // This should come from middleware
  
  if (!userId) {
    return res.status(401).json({
      error: true,
      message: "Unauthorized: No user ID found",
    });
  }

  const { name, email, address, profilePic } = req.body;

  const updateFields = {};
  if (name) updateFields.name = name;
  if (email) updateFields.email = email;
  if (address) updateFields.address = address;

  if (profilePic) {
    if (
      !profilePic.startsWith("data:image/jpeg") &&
      !profilePic.startsWith("data:image/png") &&
      !profilePic.startsWith("data:image/jpg")
    ) {
      return res.status(400).json({
        error: true,
        message: "Only JPEG or PNG images allowed",
      });
    }
    updateFields.profilePic = profilePic;
  }

  if (Object.keys(updateFields).length === 0) {
    return res.status(400).json({
      error: true,
      message: "No fields to update",
    });
  }

  try {
    // Check if email already exists for another user
    if (email) {
      const existingUser = await userModel.findOne({ email, _id: { $ne: userId } });
      if (existingUser) {
        return res.status(400).json({
          error: true,
          message: "Email already exists",
        });
      }
    }

    const updatedUser = await userModel.findByIdAndUpdate(
      userId,
      updateFields,
      { 
        new: true,
        runValidators: true // Ensure validation runs
      }
    );

    if (!updatedUser) {
      return res.status(404).json({
        error: true,
        message: "User not found",
      });
    }

    // Remove sensitive data
    const userResponse = updatedUser.toObject();
    delete userResponse.password;

    res.json({
      error: false,
      message: "Profile updated successfully",
      data: userResponse,
    });
  } catch (err) {
    console.error("Update error:", err);
    
    if (err.code === 11000) {
      return res.status(400).json({
        error: true,
        message: "Email already exists",
      });
    }
    
    res.status(500).json({ 
      error: true, 
      message: "Server error",
      details: process.env.NODE_ENV === 'development' ? err.message : undefined
    });
  }
};

module.exports = updateUserProfile;