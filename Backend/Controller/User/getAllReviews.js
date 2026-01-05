const ReviewModel = require("../../models/ReviewModel");
const ProductModel = require("../../models/ProductModel");
const userModel = require("../../models/UserModel");

const getAllReviews = async (req, res) => {
  try {
    const reviews = await ReviewModel.find()
      .populate("user", "name")
      .populate("product", "name")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      reviews: reviews.map(r => ({
        id: r._id, // Ensure consistent ID naming
        username: r.user?.name || "Deleted User", // Handle missing user
        productName: r.product?.name || "Deleted Product", // Handle missing product
        rating: r.rating,
        comment: r.comment,
        createdAt: r.createdAt,
      }))
    });
  } catch (error) {
    console.error("Error fetching reviews:", error);
    res.status(500).json({ 
      success: false, 
      message: "Failed to fetch reviews." 
    });
  }
};

const deleteReview = async (req, res) => {
  const { id } = req.params;

  try {
    const deleted = await ReviewModel.findByIdAndDelete(id); // Fixed model reference

    if (!deleted) {
      return res.status(404).json({ 
        success: false, 
        message: "Review not found." 
      });
    }

    res.status(200).json({ 
      success: true, 
      message: "Review deleted successfully." 
    });
  } catch (error) {
    console.error("Error deleting review:", error);
    res.status(500).json({ 
      success: false, 
      message: "Failed to delete review." 
    });
  }
};

module.exports = {
  getAllReviews,
  deleteReview,
};