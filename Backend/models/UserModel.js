const mongoose = require('mongoose');

const userSchema = mongoose.Schema(
  {
    name: String,
    email: {
      type: String,
      unique: true,
      required: true,
    },
    address: {
      type: String,
      required: true,
    },
    password: {
      type: String,
      required: true,
    },
    profilePic: { type: String, default: "" },
    role: {type: String},
      
    resetPasswordOtp: {
      type: String,
      default: null,
    },
    resetPasswordOtpExpiresAt: {
      type: Date,
      default: null,
    },
  },
  
  { timestamps: true } 
);

const userModel = mongoose.model('user', userSchema);
module.exports = userModel;
