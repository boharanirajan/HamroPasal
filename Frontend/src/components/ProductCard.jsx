// src/components/ProductCard.jsx

import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import DisplayNepaliCurrency from '../helpers/DisplayCurrency';
import addToCart from '../helpers/AddToCart';
import Context from '../ContextAPI';
import { setUserDetails } from "../Store/userSlice";
import { useSelector } from 'react-redux';

const ProductCard = ({ product }) => {
    const { fetchUserAddToCart } = useContext(Context);
    const navigate = useNavigate(); 
       const user = useSelector((state) => state?.user?.user);
    // Function to handle Add to Cart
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


    // const handleAddToCart = async (e) => {
    //     e.preventDefault(); // Prevent redirect
    //     await addToCart(e, product._id);
    //     await fetchUserAddToCart();
    // };

    return (
        <Link
            to={`/product/${product?._id}`}
            className="bg-white rounded-md shadow hover:shadow-lg transition-transform hover:scale-105 cursor-pointer overflow-hidden"
        >
            {/* Image */}
            <div className="bg-gray-100 h-48 flex items-center justify-center relative">
                <img
                    className="h-36 object-contain"
                    src={product?.productImage?.[0]}
                    alt={product?.productName}
                />
                {/* Discount Badge */}
                <span className="absolute top-2 left-2 bg-red-600 text-white text-xs px-2 py-0.5 rounded">
                    {Math.round(((product.price - product.sellingPrice) / product.price) * 100)}% OFF
                </span>
            </div>

            {/* Info */}
            <div className="p-4 space-y-2">
                <h2 className="font-medium text-sm text-black line-clamp-2">{product.productName}</h2>
                <p className="text-xs text-gray-500 capitalize">{product.category}</p>

                {/* Price */}
                <div className="flex gap-2 items-center">
                    <p className="text-red-600 font-semibold text-sm">{DisplayNepaliCurrency(product.sellingPrice)}</p>
                    <p className="text-gray-400 text-xs line-through">{DisplayNepaliCurrency(product.price)}</p>
                </div>

                <button
                    onClick={handleAddToCart}
                    className="bg-orange-500 hover:bg-orange-600 text-white text-xs px-3 py-1 rounded"
                >
                    Add to Cart
                </button>
            </div>
        </Link>
    );
};

export default ProductCard;
