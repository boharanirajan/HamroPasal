const express = require('express');
const router = express.Router();
const authToken = require('../Middleware/AurthToken');
const {
  checkout,
  verifyPayment
} = require('../Controller/Order/PaymentController');

router.post('/checkout', authToken, checkout);
router.get('/verify-payment', authToken, verifyPayment);

module.exports = router;