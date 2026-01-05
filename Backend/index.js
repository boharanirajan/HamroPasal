const express = require('express');
const cors = require('cors');
const cookieParser = require('cookie-parser'); //  Correct declaration
require('dotenv').config(); 
const connectDB = require('./config/db');
const router = require('./routes/index');

const app = express();
app.use(cors({
  origin: process.env.FRONTEND_URL,   
  credentials: true                   
}));

//  Increase request size limit to 3MB
app.use(express.json({ limit: '3mb' }));
app.use(express.urlencoded({ limit: '3mb', extended: true }));

app.use(express.json());
app.use(cookieParser()); // Middleware to parse cookies
app.use("/api", router);

const PORT = process.env.PORT || 8000;

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log("Connected to DB");
    console.log(`Server is running on port ${PORT}`);
  });
});
