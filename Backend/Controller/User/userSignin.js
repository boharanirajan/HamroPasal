// Import required modules
const bcrypt = require('bcrypt');

const jwt = require('jsonwebtoken');
const userModel = require('../../models/UserModel');

// User SignIn Controller
const userSignInController = async (req, res) => {
  
    const { email, password } = req.body;

     if (!email ) {
            return res.status(400).json({
                message: "Please provide a  email address",
                error: true
            });
        }


         if (!password) {
            return res.status(400).json({
                message: "Please provide password",
                error: true
            });
        }



    // Check if user exists with the given email
    const user = await userModel.findOne({ email });


       if (!user) {
            return res.status(400).json({
                message: "User not found",
                error: true
            });
        }

    
 

    // Compare provided password with the stored hashed password
    const checkPassword = await bcrypt.compare(password, user.password);
    //console.log('check password', checkPassword);

    if (checkPassword) {
      
      // Prepare token payload
      const tokenData = {
        _id: user._id, 
        email: user.email,
      };

      /// Generate JWT token with secret and expiration
      const token = await jwt.sign(
        { tokenData },
        process.env.TOKEN_SECRET_KEY,
        { expiresIn: '1h' }
      );

      // Cookie options (secure and HTTP only)
      const tokenOption = {
        httpOnly: true,
        secure: false, // Make sure you're using HTTPS in production
      };

      // Set cookie and send response
      res.cookie("token", token, tokenOption).json({
        message: "Login successful",
        data: token,
        success: true,
        error: false,
      });
      
      
    } else {
       return res.status(401).json({ message: "Invalid password", error: true });
    }

  } 


module.exports = userSignInController;
