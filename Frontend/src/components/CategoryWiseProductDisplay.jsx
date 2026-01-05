import React, { useContext, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import FetchCategoryWiseProduct from '../helpers/FetchCategoryWiseProduct';
import DisplayNepaliCurrency from '../helpers/DisplayCurrency';
import addToCart from '../helpers/AddToCart';
import Context from '../ContextAPI';
import scrollTop from '../helpers/ScrollTop';

const CategoryWiseProductDisplay = ({ category, heading }) => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);

    const{fetchUserAddToCart}  = useContext(Context);

    const handleAddToCart= async(e,id)=>
    {
     await addToCart(e,id)
     await fetchUserAddToCart()
    }

// This function fetches category-wise products from the backend.
  const fetchData = async () => {
    setLoading(true);
    const categoryProduct = await FetchCategoryWiseProduct(category);
     // Store the fetched product data in state.
    setData(categoryProduct?.data || []);
    setLoading(false);
  };

  useEffect(() => {
    fetchData();
  }, [category]);

  return (
    <div className='container mx-auto px-4 my-6 overflow-x-auto scrollbar-none '>
      <h2 className='text-2xl font-semibold py-4'>{heading}</h2>

      <div onClick={scrollTop}
      className='grid grid-cols-[repeat(auto-fit,_minmax(280px,_1fr))] gap-6 scroll-smooth '>
        {loading ? (
          <p>Loading...</p>
        ) : (
          data.map((product, index) => (
            <Link
              to={`/product/${product?._id}`}
              key={index}
              className='w-full bg-white rounded-md shadow hover:shadow-lg transition-transform hover:scale-105 cursor-pointer'
            >
              <div className='bg-gray-100 h-48 flex items-center justify-center relative'>
                <img
                  className='h-36 object-contain'
                  src={product.productImage[0]}
                  alt={product.productName || 'Product Image'}
                />
                <span className='absolute top-2 left-2 bg-red-600 text-white text-xs px-2 py-0.5 rounded'>
                  {Math.round(((product.price - product.sellingPrice) / product.price) * 100)}% OFF
                </span>
              </div>

              <div className='p-4 grid gap-2'>
                <h3 className='font-medium text-sm md:text-base line-clamp-2 text-black'>
                  {product?.productName}
                </h3>
                <p className='text-xs text-gray-500 capitalize'>{product?.category}</p>

                <div className='flex gap-2 items-center'>
                  <p className='text-red-600 font-semibold text-sm'>
                    {DisplayNepaliCurrency(product.sellingPrice)}
                  </p>
                  <p className='text-gray-400 font-medium text-xs line-through'>
                    {DisplayNepaliCurrency(product.price)}
                  </p>
                </div>

                <button
                  onClick={(e)=>handleAddToCart(product?._id)}
                  className='bg-orange-500 hover:bg-orange-600 text-white text-xs px-3 py-1 rounded mt-1'
                >
                  Add to Cart
                </button>
              </div>
            </Link>
          ))
        )}
      </div>
    </div>
  );
};

export default CategoryWiseProductDisplay;