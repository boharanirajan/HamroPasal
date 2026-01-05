const bcrypt = require('bcrypt');
const userModel = require('../../models/UserModel');
const { transporter } = require('../../Mail/mailConfig');

// Email validation regex
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Strong password regex
const strongPasswordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

const nameRegex = /^[A-Za-z\s]+$/;


const addressRegex = /^[A-Za-z0-9\s]+$/; // Letters, numbers, and spaces

async function registerUser(req, res) {
    try {
        const { email, password, name, address, profilePic } = req.body;

        //  Input validations
        if (!email || !emailRegex.test(email)) {
            return res.status(400).json({
                message: "Please provide a valid email address",
                error: true
            });
        }

        if (!password || !strongPasswordRegex.test(password)) {
            return res.status(400).json({
                message: "Password must be at least 8 characters long and include uppercase, lowercase, number, and special character",
                error: true
            });
        }

         //  Name validation (single alphabet character)
        if (!name || !nameRegex.test(name)) {
            return res.status(400).json({
                message: "Name must be a single alphabet character",
                error: true
            });
        }

        //  Address validation (letters, numbers, spaces)
        if (!address || !addressRegex.test(address)) {
            return res.status(400).json({
                message: "Address must contain only letters and numbers",
                error: true
            });
        }


        //  Check if user already exists
        const existingUser = await userModel.findOne({ email });
        if (existingUser) {
            return res.status(400).json({
                message: "User already exists with this email",
                error: true
            });
        }

        //  Validate base64 image (if provided)
        if (profilePic && typeof profilePic === 'string') {
            if (
                !(
                    profilePic.startsWith('data:image/jpeg') ||
                    profilePic.startsWith('data:image/png')
                )
            ) {
                return res.status(400).json({
                    message: "Only JPEG and PNG Base64 images are allowed",
                    error: true
                });
            }
        }

        
        //  Hash the password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        //  Create new user
        const newUser = new userModel({
            email,
            password: hashedPassword,
            name,
            address,
            profilePic: profilePic || "",
            role: "GENERAL"
        });

        const savedUser = await newUser.save();

        //  Send welcome email
        await transporter.sendMail({
            from: process.env.EMAIL_SENDER,
            to: email,
            subject: 'Welcome to HamroPasal',
            html: `<b>Welcome to HamroPasal!</b><p>Your account has been created successfully.</p>`
        });

        //  Respond with user data
        res.status(201).json({
            data: savedUser,
            success: true,
            error: false,
            message: "User created successfully"
        });

    } catch (err) {
        res.status(500).json({
            message: err.message || "Something went wrong",
            error: true,
            success: false
        });
    }
}

module.exports = registerUser;
