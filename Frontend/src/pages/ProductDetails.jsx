import React, { useState, useEffect, useCallback, useRef, useContext } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { FaStar, FaStarHalfAlt, FaRegStar } from "react-icons/fa";
import { toast } from 'react-toastify';
import Summaryapi from '../common';
import DisplayNepaliCurrency from '../helpers/DisplayCurrency';
//import CategoryWiseProductDisplay from '../components/CategoryWiseProductDisplay';
import addToCart from '../helpers/AddToCart';
import Context from '../ContextAPI';
import { setUserDetails } from "../Store/userSlice";
import { useSelector } from 'react-redux'

// Add this import:
import SimilarProductsDisplay from '../components/SimilarProductsDisplay';
const ProductDetails = () => {
  const [data, setData] = useState({
    productName: "",
    brandName: "",
    category: "",
    productImage: [], 
    description: "",
    price: "",
    sellingPrice: "",
    rating: 0,
    numReviews: 0
  });

  const params = useParams();  // get product id from route
  const [loading, setLoading] = useState(false);
  const [reviewLoading, setReviewLoading] = useState(false);
  const [reviews, setReviews] = useState([]);
  const [showAllReviews, setShowAllReviews] = useState(false);
  const [userReview, setUserReview] = useState({ rating: 0, comment: "" });
  //This line creates a new array with a fixed length of four elements (default value is null).
  const productImageListLoading = new Array(4).fill(null); 
  const [activeImage, setActiveImage] = useState("");
  const [zoomPosition, setZoomPosition] = useState({ x: 0, y: 0 });
  const [showZoom, setShowZoom] = useState(false);
  const imageContainerRef = useRef(null);

  
// User from Redux store

   const user = useSelector((state) => state?.user?.user);
     // Context function for updating cart
  const { fetchUserAddToCart } = useContext(Context);
  const navigate = useNavigate();

  // Fetch product details
  const fetchProductDetails = async () => {
    setLoading(true);
    try {
      const response = await fetch(Summaryapi.productDetails.url, {
        method: Summaryapi.productDetails.method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ productId: params?.id })
      });

      const result = await response.json();
      if (result.success) {
        setData({
          ...result.data,
          rating: result.data.rating || 0,
          numReviews: result.data.numReviews || 0
        });
        setActiveImage(result.data?.productImage[0] || "");
      }
    } catch (err) {
      console.error("Error fetching product:", err.message);
      toast.error("Failed to load product details");
    } finally {
      setLoading(false);
    }
  };


  
  // Fetch product reviews
const fetchReviews = async () => {
  setReviewLoading(true);
  try {
    const response = await fetch(`${Summaryapi.getreviews.url}${params.id}`, {// API endpoint with dynamic ID
      method: Summaryapi.getreviews.method,
    });

    const contentType = response.headers.get("content-type");
    if (!contentType || !contentType.includes("application/json")) {
      const text = await response.text();
      throw new Error(`Expected JSON but got: ${text.slice(0, 100)}...`);
    }

    const result = await response.json();

    if (response.ok) {
      //  Extract the reviews array
      setReviews(result.reviews); 
    } else {
      throw new Error(result.message || "Failed to fetch reviews");
    }
  } catch (err) {
    console.error("Error fetching reviews:", err.message);

    if (!err.message.includes("Expected JSON but got")) {
      toast.error("Failed to load reviews. Please try again later.");
    }
  } finally {
    setReviewLoading(false);
  }
};

  useEffect(() => {
    fetchProductDetails();
    fetchReviews();
  }, [params.id]);

  const handleMouseEnterProduct = (imageURL) => {
    setActiveImage(imageURL);
  };

  const handleZoomImage = useCallback((e) => {
    if (!imageContainerRef.current || !showZoom) return;
    
    const container = imageContainerRef.current;
    const { left, top, width, height } = container.getBoundingClientRect();
    
    let x = e.clientX - left;
    let y = e.clientY - top;
    
    x = Math.max(0, Math.min(x, width));
    y = Math.max(0, Math.min(y, height));
    
    const xPercent = (x / width) * 100;
    const yPercent = (y / height) * 100;
    
    setZoomPosition({ x: xPercent, y: yPercent });
  }, [showZoom]);

  const handleMouseEnterMainImage = () => {
    setShowZoom(true);
  };

  const handleMouseLeaveMainImage = () => {
    setShowZoom(false);
  };

  // Calculate discount percentage
  const discountPercent = Math.round(((data.price - data.sellingPrice) / data.price) * 100);
   
   const handleAddToCart = async (e, id) => {
        e.preventDefault(); // prevent default link click

        if (!user?._id) {
            // If user is not logged in, redirect to login page
            navigate('/login');
            return;
        }

        // If logged in, add product to cart
        await addToCart(e, id);
        await fetchUserAddToCart();
    };
  // const handleAddToCart = async (e, id) => {
  //   await addToCart(e, id);
  //   fetchUserAddToCart();
  // };

  const handleBuyProduct = async (e, id) => {
    await addToCart(e, id);
    fetchUserAddToCart();
    navigate("/cart");
  };

  // Handle review submission
  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    
    // Check if user is logged in
    // if (!user) {
    //   toast.error("Please login to submit a review");
    //   navigate("/login");
    //   return;
    // }

    try {
      const response = await fetch(Summaryapi.addratings.url, {
        method: Summaryapi.addratings.method,
        credentials: 'include',
        headers: { 
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          product: params.id,
          rating: userReview.rating,
          comment: userReview.comment
        })
      });

      const result = await response.json();
      if (response.ok) {
        toast.success("Review submitted successfully!");
        setUserReview({ rating: 0, comment: "" });
        fetchProductDetails();
        fetchReviews();
      } else {
        throw new Error(result.message || "Failed to submit review");
      }
    } catch (err) {
      toast.error(err.message);
    }
  };

  // Render star rating
  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    
    for (let i = 1; i <= 5; i++) {
      if (i <= fullStars) {
        stars.push(<FaStar key={i} className="text-amber-400" />);
      } else if (i === fullStars + 1 && hasHalfStar) {
        stars.push(<FaStarHalfAlt key={i} className="text-amber-400" />);
      } else {
        stars.push(<FaRegStar key={i} className="text-amber-400" />);
      }
    }
    
    return stars;
  };

  // Format review date
  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  return (
    <div className='container mx-auto p-4 max-w-6xl'>
      <div className='min-h-[200px] flex flex-col lg:flex-row gap-8'>
        {/* Product Images Section */}
        <div className='flex flex-col lg:flex-row-reverse gap-6'>
          {/* Main Image Container */}
          <div 
            ref={imageContainerRef}
            className={`relative h-[400px] w-[400px] bg-slate-100 rounded-lg overflow-hidden border ${
              showZoom ? 'cursor-zoom-in' : 'cursor-default'
            }`}
            onMouseMove={handleZoomImage}
            onMouseEnter={handleMouseEnterMainImage}
            onMouseLeave={handleMouseLeaveMainImage}
          >
            {activeImage && (
              <img 
                className='h-full w-full object-contain p-4'
                src={activeImage} 
                alt="Main product" 
              />
            )}
            
            {/* Zoom Lens */}
            {showZoom && (
              <div 
                className='absolute w-40 h-40 bg-white/30 border-2 border-orange-400 pointer-events-none'
                style={{
                  left: `calc(${zoomPosition.x}% - 80px)`,
                  top: `calc(${zoomPosition.y}% - 80px)`,
                  boxShadow: '0 0 8px rgba(0,0,0,0.3)'
                }}
              />
            )}
          </div>
          
          {/* Zoom Preview */}
          {showZoom && (
            <div className='hidden lg:block fixed right-10 top-1/2 transform -translate-y-1/2 
            w-[620px] h-[400px] bg-white border-2 border-gray-300 rounded-lg shadow-xl overflow-hidden z-10'>
              <div 
                className='w-full h-full bg-cover bg-no-repeat'
                style={{
                  backgroundImage: `url(${activeImage})`,
                  backgroundPosition: `${zoomPosition.x}% ${zoomPosition.y}%`,
                  backgroundSize: '1000px'
                }}
              />
            </div>
          )}
          
          {/* Thumbnail Gallery */}
          <div className='flex lg:flex-col gap-3 overflow-auto max-h-[400px] scrollbar-thin
           scrollbar-thumb-gray-300 scrollbar-track-gray-100'>
            {loading ? (
              productImageListLoading.map((_, index) => (
                <div 
                  className='h-20 w-20 bg-slate-200 rounded-lg animate-pulse flex-shrink-0' 
                  key={`loading-${index}`}
                />
              ))
            ) : (
              data.productImage.map((imgUrl, index) => (
                <div 
                  className={`h-20 w-20 bg-slate-100 rounded-lg p-1 flex-shrink-0 cursor-pointer border-2 ${
                    activeImage === imgUrl ? 'border-orange-500' : 'border-transparent'
                  }`}
                  key={imgUrl}
                  onClick={() => handleMouseEnterProduct(imgUrl)}
                >
                  <img 
                    className='w-full h-full object-contain'
                    src={imgUrl} 
                    alt={`Thumbnail ${index + 1}`}
                    onMouseEnter={() => handleMouseEnterProduct(imgUrl)}
                  />
                </div>
              ))
            )}
          </div>
        </div>
        
        {/* Product Details */}
        <div className='flex-1 flex flex-col gap-3'>
          <div className='flex gap-2 items-center'>
            <span className='font-medium'>Brand:</span>
            <span className='bg-orange-100 text-orange-800 px-3 py-1 rounded-full text-sm'>
              {data.brandName}
            </span>
          </div>
          
          <h1 className='text-2xl lg:text-3xl font-bold text-gray-800'>
            {data.productName}
          </h1>
          
          <p className='text-gray-600 capitalize'>{data.category}</p>
          
          <div className='flex items-center gap-1'>
            <div className='flex text-amber-400'>
              {renderStars(data.rating)}
            </div>
            <span className='text-gray-500 ml-2 text-sm'>
              ({data.numReviews} reviews)
            </span>
          </div>
          
          <div className='flex items-end gap-3 my-2'>
            <span className='text-2xl font-bold text-red-600'>
              {DisplayNepaliCurrency(data.sellingPrice)}
            </span>
            <span className='text-gray-400 line-through'>
              {DisplayNepaliCurrency(data.price)}
            </span>
            <span className='bg-red-100 text-red-700 px-2 py-1 rounded text-sm'>
              -{discountPercent}% 
            </span>
          </div>
          
          <div className='flex gap-4 my-4'>
            <button
              onClick={(e) => handleBuyProduct(e, data._id)}
              className='bg-orange-600 hover:bg-orange-700 text-white font-medium px-6 py-3 
              rounded-full transition-colors'
            >
              Buy Now
            </button>
            <button
              onClick={(e) => handleAddToCart(e, data._id)}
              className='bg-yellow-600 hover:bg-yellow-700 text-white font-medium px-6 py-3 
              rounded-full transition-colors'
            >
              Add to Cart
            </button>
          </div>
          
          <div className='mt-4'>
            <h3 className='font-bold text-gray-800 mb-2'>Description:</h3>
            <p className='text-gray-600 leading-relaxed'>{data.description}</p>
          </div>
        </div>
      </div>
      
      {/* Reviews Section */}
      <div className='mt-12 border-t pt-8'>
        <h2 className='text-2xl font-bold text-gray-800 mb-6'>Customer Reviews</h2>
        
        {/* Review Form */}
        <div className='bg-gray-50 p-6 rounded-lg mb-8'>
          <h3 className='text-lg font-semibold mb-4'>Write a Review</h3>
          <form onSubmit={handleReviewSubmit}>
            <div className='mb-4'>
              <label className='block text-gray-700 mb-2'>Your Rating</label>
              <div className='flex gap-1'>
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    type='button'
                    key={star}
                    onClick={() => setUserReview({...userReview, rating: star})}
                    className={`text-2xl ${
                      star <= userReview.rating 
                        ? 'text-amber-500' 
                        : 'text-gray-300'
                    }`}
                  >
                    {star <= userReview.rating ? <FaStar /> : <FaRegStar />}
                  </button>
                ))}
              </div>
            </div>
            
            <div className='mb-4'>
              <label className='block text-gray-700 mb-2'>Your Review</label>
              <textarea
                value={userReview.comment}
                onChange={(e) => setUserReview({...userReview, comment: e.target.value})}
                className='w-full p-3 border rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent'
                rows='4'
                placeholder='Share your experience with this product...'
                required
              />
            </div>
            
            <button
              type='submit'
              className='bg-orange-600 hover:bg-orange-700 text-white font-medium px-6 py-2 rounded-lg transition-colors'
            >
              Submit Review
            </button>
          </form>
        </div>
        
        {/* Reviews List */}
        {reviewLoading ? (
          <div className='flex justify-center items-center h-40'>
            <div className='animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-orange-500'></div>
          </div>
        ) : reviews.length > 0 ? (
          <>
            <h3 className='text-xl font-semibold mb-4'>Customer Feedback</h3>
            <div className='space-y-6'>
              {reviews.slice(0, showAllReviews ? reviews.length : 2).map((review) => (
                <div key={review._id} className='bg-white p-5 rounded-lg shadow-sm'>
                  <div className='flex items-center mb-3'>
                    <div className='w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center mr-3'>
                      <span className='font-semibold text-gray-700'>
                        {review.user?.name?.charAt(0) || 'A'}
                      </span>
                    </div>
                    <div>
                      <h4 className='font-medium text-gray-800'>
                        {review.user?.name || 'Anonymous'}
                      </h4>
                      <div className='flex items-center'>
                        <div className='flex text-amber-400 mr-2'>
                          {renderStars(review.rating)}
                        </div>
                        <span className='text-sm text-gray-500'>
                          {formatDate(review.createdAt)}
                        </span>
                      </div>
                    </div>
                  </div>
                  <p className='text-gray-600 mt-2 pl-12'>{review.comment}</p>
                </div>
              ))}
            </div>
            
            {reviews.length > 2 && (
              <button
                onClick={() => setShowAllReviews(!showAllReviews)}
                className='mt-6 text-orange-600 hover:text-orange-800 font-medium flex items-center justify-center w-full py-3 border border-orange-200 rounded-lg'
              >
                {showAllReviews ? 'Show Less Reviews' : `See All ${reviews.length} Reviews`}
              </button>
            )}
          </>
        ) : (
          <div className='text-center py-10 bg-gray-50 rounded-lg'>
            <p className='text-gray-500'>No reviews yet. Be the first to review!</p>
          </div>
        )}
      </div>
      
      {/* Recommended Products */}
      {/* {data.category && (
        <CategoryWiseProductDisplay 
          category={data.category} 
          heading="Recommended Products" 
        />
      )} */}
{/* Similar Products You Might Like*/}
      {data._id && (
          <SimilarProductsDisplay 
              productId={data._id} 
              userId={user._id} 
              heading="Similar Products You Might Like" 
          />
      )}
    </div>
  );
};

export default ProductDetails;