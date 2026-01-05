import React, { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import DisplayNepaliCurrency from '../helpers/DisplayCurrency';
import Context from '../ContextAPI';
import addToCart from '../helpers/AddToCart';

const VerticalCart = ({ data }) => {
  const navigate = useNavigate();
  const { fetchUserAddToCart } = useContext(Context);

  const handleCardClick = (id) => {
    navigate(`/product/${id}`);
    window.scrollTo(0, 0);  // Scroll to top
  };

  const handleAddToCart = async (e, id) => {
    e.stopPropagation();  // Prevent card navigation
    await addToCart(e, id);
    fetchUserAddToCart();
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {data.map((product) => {
        const discountPercent = Math.round(
          ((product.price - product.sellingPrice) / product.price) * 100
        );
        
        return (
          <div
            key={product._id}
            onClick={() => handleCardClick(product._id)}
            className="bg-white rounded-lg shadow-md overflow-hidden cursor-pointer hover:shadow-xl transition-shadow duration-300 flex flex-col h-full"
          >
            <div className="relative bg-gray-100 h-48 flex items-center justify-center p-4">
              <img
                className="max-h-full max-w-full object-contain"
                src={product.productImage[0]}
                alt={product.productName || 'Product'}
                loading="lazy"
              />
              {discountPercent > 0 && (
                <span className="absolute top-2 left-2 bg-red-600 text-white text-xs px-2 py-1 rounded">
                  {discountPercent}% OFF
                </span>
              )}
            </div>

            <div className="p-4 flex-grow flex flex-col">
              <h3 className="font-semibold text-gray-800 line-clamp-2 mb-2">
                {product.productName}
              </h3>
              <p className="text-xs text-gray-500 capitalize mb-2">
                {product.category}
              </p>
              
              <div className="mt-auto">
                <div className="flex justify-between items-center mb-3">
                  <p className="text-red-600 font-bold">
                    {DisplayNepaliCurrency(product.sellingPrice)}
                  </p>
                  {discountPercent > 0 && (
                    <p className="text-gray-400 text-sm line-through">
                      {DisplayNepaliCurrency(product.price)}
                    </p>
                  )}
                </div>
                
                <button
                  onClick={(e) => handleAddToCart(e, product._id)}
                  className="w-full bg-orange-500 hover:bg-orange-600 text-white py-2 rounded transition-colors text-sm"
                >
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default VerticalCart;