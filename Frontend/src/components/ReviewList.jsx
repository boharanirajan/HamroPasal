import React, { useEffect, useState } from 'react';
import Summaryapi from '../common';

const ReviewList = ({ productId }) => {
  const [reviews, setReviews] = useState([]);

  const fetchReviews = async () => {
    try {
      const res = await fetch(Summaryapi.getreviews.url + productId);
      const data = await res.json();

      if (!res.ok) throw new Error(data.error || 'Failed to fetch reviews');
      setReviews(data);
    } catch (err) {
      console.error('Error fetching reviews:', err.message);
    }
  };

  useEffect(() => {
    fetchReviews();
  }, [productId]);

  return (
    <div className='mt-8'>
      <h3 className='text-xl font-semibold mb-4'>User Reviews</h3>
      {reviews.length === 0 ? (
        <p>No reviews yet</p>
      ) : (
        <>
             {/* Display only first two reviews */}
          {reviews.slice(0, 2).map((r) => (
            <div key={r._id} className='border-b py-4'>
              <strong>{r.user?.name || 'Anonymous'}</strong> - {r.rating} ★
              <p className='text-gray-700'>{r.comment}</p>
            </div>
          ))}
        </>
      )}
    </div>
  );
};

export default ReviewList;
