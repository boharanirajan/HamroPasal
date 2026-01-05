const mongoose = require('mongoose');


const addToCartProductSchema = new mongoose.Schema(
  {
    productId: {
      type: String,
      ref: 'product',
      required: true
    },
    quantity: {
      type: Number,
     
    },
   
     userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'user',
    required: true
  }
  },
  { timestamps: true }
);

const AddToCartProductModel = mongoose.model('AddToCart', addToCartProductSchema);

module.exports = AddToCartProductModel;
