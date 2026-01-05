const bcrypt = require('bcrypt');
const userModel = require('../../models/UserModel');

async function verifyOtp(req, res) {
  const { email, otp } = req.body;

  if (!email || !otp) {
    return res.status(400).json({
      success: false,
      message: "Email and OTP are  required"
    });
  }

  try {
    const user = await userModel.findOne({ email });
    
    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found"
      });
    }

    if (!user.resetPasswordOtp) {
      return res.status(400).json({
        success: false,
        message: "OTP not requested or already used"
      });
    }

    // Compare using bcrypt
    const isOtpValid = await bcrypt.compare(otp, user.resetPasswordOtp);
    
    if (!isOtpValid) {
      return res.status(401).json({
        success: false,
        message: "Invalid OTP"
      });
    }

    if (user.resetPasswordOtpExpiresAt < Date.now()) {
      return res.status(401).json({
        success: false,
        message: "OTP has expired"
      });
    }

    // Clear OTP after successful verification
    user.resetPasswordOtp = '';
    user.resetPasswordOtpExpiresAt = null;
    await user.save();

    return res.status(200).json({
      success: true,
      message: "OTP verified successfully"
    });
    
  } catch (error) {
    console.error("OTP verification error:", error);
    return res.status(500).json({
      success: false,
      message: "Server error during OTP verification"
    });
  }
}

module.exports = verifyOtp;