const rateLimit = require('express-rate-limit');
const otpLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 6, // limit each IP to  6requests per windowMs
  message: "Too many OTP requests, please try again later"
});
module.exports=otpLimiter;
