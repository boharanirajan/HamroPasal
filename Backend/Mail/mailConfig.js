// mailConfig.js
const nodemailer = require("nodemailer")

module.exports = {
  transporter: nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.EMAIL_SENDER,
      pass: process.env.EMAIL_PASS,
    },
  })
};




