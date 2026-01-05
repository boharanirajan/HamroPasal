import React, { useState } from 'react';
import { toast } from 'react-toastify';
import Summaryapi from '../common';

const ReviewForm = ({ productId, fetchReviews }) => {
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch(Summaryapi.addratings.url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
         
        },
        body: JSON.stringify({
          product: productId,
          rating,
          comment,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Error adding review');
      }

      toast.success('Review added successfully');
      setRating(0);
      setComment('');
      fetchReviews(); // Refresh review list
    } catch (err) {
      toast.error(err.message);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <label>Rating:</label>
      <select value={rating} onChange={(e) => setRating(Number(e.target.value))} required>
        <option value="">Select</option>
        {[1, 2, 3, 4, 5].map((r) => (
          <option key={r} value={r}>{r} ★</option>
        ))}
      </select>

      <label>Comment:</label>
      <textarea
        value={comment}
        onChange={(e) => setComment(e.target.value)}
        required
      ></textarea>

      <button type="submit">Submit Review</button>
    </form>
  );
};

export default ReviewForm;
