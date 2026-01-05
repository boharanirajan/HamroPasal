const mongoose = require('mongoose');

// Define the product schema
const productSchema = mongoose.Schema(
  {
    productName: { type: String },
    brandName: { type: String },
    category: { type: String },
    productImage: { type: Array }, 
    description: { type: String },
    price: { 
      type: Number, 
      min: [0, 'Price cannot be negative'] 
    },
    sellingPrice: { 
      type: Number, 
      min: [0, 'Selling price cannot be negative'] 
    },
    
    rating: { type: Number, default: 0 }, // reviews and rating add after 
   numReviews: { type: Number, default: 0 },
   

  },

  
  { timestamps: true }
);
// Add text index for search and similarity  a-this is updated
productSchema.index({ 
    productName: 'text', 
    description: 'text', 
    brandName: 'text', 
    category: 'text',
});

// Create the product model
const productModel = mongoose.model('product', productSchema);
module.exports = productModel;
