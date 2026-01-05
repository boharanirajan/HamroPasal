const jwt = require('jsonwebtoken');

const userAuth = async (req, res, next) => {
  const token = req.cookies.token || req.header("Authorization");

  //console.log("Token:", token);

  if (!token) {
    return res.status(401).json({
      success: false,
      message: "Not authorized. Please log in again.",
    });
  }

  try {
    jwt.verify(token, process.env.TOKEN_SECRET_KEY, (err, decoded) => {
      if (err) {
        return res.status(403).json({
          success: false,
          message: "Invalid or expired token.",
        });
      }

     // console.log("Decoded token:", decoded);

      //  Attach user ID for controller access
      req.userId = decoded.tokenData._id;

      next();
    });
  } catch (err) {
    console.error("Error in auth middleware:", err);
    res.status(400).json({
      success: false,
      message: err.message || "Authorization failed",
      error: true,
      data: [],
    });
  }
};

module.exports = userAuth;
