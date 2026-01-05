const jwt =require("jsonwebtoken");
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

      console.log("Decoded token:", decoded);

      // ✅ Attach user ID for controller access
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

module.exports= userAuth;




// check if user is authenticated 
const isAuthenticated = async (req, res) => {
  try {
    return res.json({
      success: true,
      user: {
        id: req.userId, // ✅ Now this works
        // Add more user info if needed
      }
    });
  } catch (err) {
    console.error("Authentication check error:", err);
    res.status(500).json({
      success: false,
      message: "Server error during authentication check",
    });
  }
};

module.exports = isAuthenticated;

