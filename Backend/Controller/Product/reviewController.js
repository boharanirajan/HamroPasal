const mongoose = require("mongoose");
const ReviewModel = require("../../models/ReviewModel");
const ProductModel = require("../../models/ProductModel");




//  Add a review
const addReview = async (req, res) => {
  const { product, rating, comment } = req.body;
  const userId = req.userId; 

  try {
    // Validate product ID
    if (!mongoose.Types.ObjectId.isValid(product)) {
      return res.status(400).json({ success: false, message: "Invalid product ID." });
    }

    // Validate rating range
    if (typeof rating !== "number" || rating < 1 || rating > 5) {
      return res.status(400).json({ success: false, message: "Rating must be between 1 and 5." });
    }

    // Prevent duplicate reviews by same user
    const existingReview = await ReviewModel.findOne({ user: userId, product });
    if (existingReview) {
      return res.status(400).json({
        success: false,
        message: "You have already reviewed this product.",
      });
    }

    // Create and save the review
    const newReview = new ReviewModel({
      user: userId,
      product,
      rating,
      comment,
    });

    await newReview.save();

    // Recalculate product's average rating and total reviews
    await updateProductRating(product);

    res.status(201).json({
      success: true,
      message: "Review added successfully",
      review: newReview,
    });
  } catch (err) {
    console.error("Error adding review:", err);
    res.status(500).json({
      success: false,
      message: "Failed to add review",
      error: err.message,
    });
  }
};

//  Get all reviews for a product
const getProductReviews = async (req, res) => {
  const { productId } = req.params;

  try {
    if (!mongoose.Types.ObjectId.isValid(productId)) {
      return res.status(400).json({ success: false, message: "Invalid product ID." });
    }

    const reviews = await ReviewModel.find({ product: productId })
      .populate("user", "name ")  
      .sort({ createdAt: -1 });

    res.status(200).json({ success: true, reviews });
  } catch (err) {
    console.error("Error getting reviews:", err);
    res.status(500).json({ success: false, message: err.message });
  }
};

//  Helper: Update product rating and review count
const updateProductRating = async (productId) => {
  try {
    const result = await ReviewModel.aggregate([
      { $match: { product: new mongoose.Types.ObjectId(productId) } },
      {
        $group: {
          _id: null,
          averageRating: { $avg: "$rating" },
          count: { $sum: 1 },
        },
      },
    ]);

    if (result.length > 0) {
      const { averageRating, count } = result[0];

      await ProductModel.findByIdAndUpdate(productId, {
        rating: parseFloat(averageRating.toFixed(1)),
        numReviews: count,
      });
    } else {
      // No reviews, reset stats
      await ProductModel.findByIdAndUpdate(productId, {
        rating: 0,
        numReviews: 0,
      });
    }
  } catch (err) {
    console.error("Error updating product rating:", err.message);
  }
};

module.exports = {
  addReview,
  getProductReviews,
};
