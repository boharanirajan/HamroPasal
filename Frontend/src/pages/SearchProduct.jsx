import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import VerticalCart from '../components/VerticalCart';
import Summaryapi from '../common';

const SearchProduct = () => {
  const location = useLocation();
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  // Properly parse search query
  const searchParams = new URLSearchParams(location.search);
  const searchQuery = searchParams.get('q') || '';

  const fetchProduct = async () => {
    try {
      setLoading(true);
      setError(false);
      
      //  Use query parameter format
      const response = await fetch(`${Summaryapi.searchProduct.url}?q=${encodeURIComponent(searchQuery)}`);
      
      if (!response.ok) throw new Error('Failed to fetch products');
      
      const dataResponse = await response.json();
      setData(dataResponse.data || []);
    } catch (err) {
      console.error('Search error:', err);
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (searchQuery) {
      fetchProduct();
    } else {
      setData([]);
      setLoading(false);
    }
  }, [searchQuery]);  // Only depend on searchQuery

  return (
    <div className="container mx-auto p-4 min-h-screen">
      {/* <h1 className="text-2xl font-bold mb-4">
        Search Results for: <span className="text-red-600">"{searchQuery}"</span>
      </h1> */}
      
      {loading ? (
        <div className="flex justify-center items-center h-40">
          <p className="text-lg">Loading products...</p>
        </div>
      ) : error ? (
        <div className="bg-red-100 text-red-700 p-4 rounded-lg">
          <p>Error loading products. Please try again later.</p>
        </div>
      ) : data.length === 0 ? (
        <div className="bg-white rounded-lg shadow p-6 text-center">
          <p className="text-lg">No products found matching your search</p>
        </div>
      ) : (
        <>
          <p className="mb-4 text-gray-600">{data.length} product(s) found</p>
          <VerticalCart data={data} />
        </>
      )}
    </div>
  );
};

export default SearchProduct;