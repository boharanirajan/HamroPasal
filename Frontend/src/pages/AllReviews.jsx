import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { MdDelete, MdStar, MdStarHalf, MdStarOutline, MdRefresh } from "react-icons/md";
import Summaryapi from "../common";
import { format } from "date-fns";

const StarRating = ({ rating }) => {
  const fullStars = Math.floor(rating);
  const halfStar = rating % 1 >= 0.5;
  const emptyStars = 5 - fullStars - (halfStar ? 1 : 0);

  return (
    <div className="flex justify-center text-amber-500">
      {[...Array(fullStars)].map((_, i) => (
        <MdStar key={`full-${i}`} size={18} />
      ))}
      {halfStar && <MdStarHalf size={18} />}
      {[...Array(emptyStars)].map((_, i) => (
        <MdStarOutline key={`empty-${i}`} size={18} />
      ))}
      <span className="ml-2 text-gray-700 font-medium">{rating.toFixed(1)}</span>
    </div>
  );
};

const AllReviews = () => {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [expandedComments, setExpandedComments] = useState({});

  const fetchReviews = async () => {
    try {
      setLoading(true);
      const response = await fetch(Summaryapi.getAllReviews.url);
      const data = await response.json();
      setReviews(data?.reviews || []);
    } catch (error) {
      console.error("Error fetching reviews:", error);
      toast.error("Failed to load reviews");
    } finally {
      setLoading(false);
    }
  };

  const deleteReview = async (id) => {
    if (!window.confirm("Are you sure you want to delete this review?")) return;
    
    try {
      const res = await fetch(`${Summaryapi.deleteReview.url}${id}`, {
        method: "DELETE",
      });
      const data = await res.json();
      if (data.success) {
        toast.success("Review deleted successfully");
        fetchReviews();
      } else {
        toast.error(data.message || "Failed to delete review");
      }
    } catch (err) {
      toast.error("Error deleting review");
    }
  };

  const toggleCommentExpansion = (id) => {
    setExpandedComments(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  useEffect(() => {
    fetchReviews();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  return (
    <div className="p-4 md:p-8 max-w-6xl mx-auto">
      <div className="bg-white rounded-xl shadow-lg p-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
          <div>
            <h2 className="text-2xl font-bold text-gray-800">Customer Reviews</h2>
            <p className="text-gray-600 mt-1">
              {reviews.length} review{reviews.length !== 1 ? 's' : ''} total
            </p>
          </div>
          <button 
            onClick={fetchReviews}
            disabled={loading}
            className="mt-4 md:mt-0 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg transition duration-300 flex items-center disabled:opacity-50"
          >
            <MdRefresh className={`mr-2 ${loading ? 'animate-spin' : ''}`} size={18} />
            Refresh
          </button>
        </div>

        {loading ? (
          <div className="flex justify-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-600"></div>
          </div>
        ) : reviews.length === 0 ? (
          <div className="text-center py-12">
            <div className="bg-gray-200 border-2 border-dashed rounded-xl w-16 h-16 mx-auto flex items-center justify-center text-gray-500 mb-4">
              <MdStarOutline size={24} />
            </div>
            <h3 className="text-xl font-medium text-gray-700 mb-2">
              No Reviews Found
            </h3>
            <p className="text-gray-500">
              Customer reviews will appear here once submitted
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto rounded-lg border border-gray-200 shadow">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">#</th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">User</th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Product</th>
                  <th scope="col" className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">Rating</th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Comment</th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                  <th scope="col" className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {reviews.map((review, index) => (
                  <tr 
                    key={review.id} 
                    className="hover:bg-gray-50 transition-colors duration-150"
                  >
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{index + 1}</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="bg-gray-200 border-2 border-dashed rounded-xl w-8 h-8 flex items-center justify-center text-gray-500 mr-3">
                          <span className="font-medium text-xs">
                            {review.username?.charAt(0) || '?'}
                          </span>
                        </div>
                        <div className="text-sm font-medium text-gray-900">{review.username || "N/A"}</div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                      <div className="max-w-xs truncate" title={review.productName}>
                        {review.productName || "N/A"}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <StarRating rating={review.rating} />
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-700 max-w-xs">
                      <div>
                        <p className={`${expandedComments[review.id] ? '' : 'truncate'}`}>
                          {review.comment || "No comment provided"}
                        </p>
                        {review.comment && review.comment.length > 60 && (
                          <button
                            onClick={() => toggleCommentExpansion(review.id)}
                            className="text-indigo-600 hover:text-indigo-800 text-xs mt-1 font-medium"
                          >
                            {expandedComments[review.id] ? 'Show less' : 'Read more'}
                          </button>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {format(new Date(review.createdAt), 'MMM dd, yyyy')}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-center text-sm font-medium">
                      <button
                        onClick={() => deleteReview(review.id)}
                        className="text-red-600 hover:text-red-900 transition-colors duration-300 p-2 rounded-full hover:bg-red-50"
                        title="Delete review"
                      >
                        <MdDelete size={18} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default AllReviews;