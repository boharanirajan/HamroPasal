const { transporter } = require("../../Mail/mailConfig");
const userModel = require("../../models/UserModel");
const bcrypt = require('bcrypt'); // Add bcrypt

const sendResetOtp = async (req, res) => {
  const { email } = req.body;

  if (!email) {
    return res.status(400).json({ 
      success: false, 
      message: "Email is required" 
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

    // Generate OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    
    // Hash the OTP before saving
    const saltRounds = 10;
    const hashedOtp = await bcrypt.hash(otp, saltRounds);
    
    user.resetPasswordOtp = hashedOtp;
    user.resetPasswordOtpExpiresAt = Date.now() + 15 * 60 * 1000; // 15 mins
    await user.save();

    // Send email
    await transporter.sendMail({
      from: process.env.EMAIL_SENDER,
      to: user.email,
      subject: "Password Reset OTP",
      text: `You can now enter your OTP: ${otp}. Your password has been changed successfully.`,
    });

    return res.status(200).json({ 
      success: true, 
      message: "OTP sent to email" 
    });

  } catch (error) {
    console.error("OTP send error:", error);
    return res.status(500).json({ 
      success: false, 
      message: "Server error during OTP processing" 
    });
  }
};

module.exports = sendResetOtp;