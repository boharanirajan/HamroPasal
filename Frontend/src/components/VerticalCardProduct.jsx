import React, { useContext, useEffect, useRef, useState } from 'react';
import FetchCategoryWiseProduct from '../helpers/FetchCategoryWiseProduct';
import DisplayNepaliCurrency from '../helpers/DisplayCurrency';
import { FaAngleLeft, FaAngleRight } from 'react-icons/fa6';
import { Link,useNavigate } from 'react-router-dom';
import addToCart from '../helpers/AddToCart';
import Context from '../ContextAPI';

import { setUserDetails } from "../Store/userSlice";
import { useSelector } from 'react-redux';

const VerticalCardProduct = ({ category, heading }) => {
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(false);
    const scrollElement = useRef();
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
    // const handleAddToCart = async (e, id) => {
    //     await addToCart(e, id);
    //     await fetchUserAddToCart();
    // };

    const fetchData = async () => {
        setLoading(true);
        const categoryProduct = await FetchCategoryWiseProduct(category);
        setLoading(false);
        setData(categoryProduct?.data || []);
    };

    useEffect(() => {
        fetchData();
    }, [category]);

    const scrollRight = () => {
        scrollElement.current.scrollLeft += 300;
    };

    const scrollLeft = () => {
        scrollElement.current.scrollLeft -= 300;
    };

    return (
        <div className="w-full px-2 sm:px-4 my-6 overflow-x-auto scrollbar-none relative">
            <h2 className="text-lg sm:text-xl md:text-2xl font-semibold py-4">{heading}</h2>

            {/* Scroll Buttons for desktop only */}
            <button
                onClick={scrollLeft}
                className="bg-white shadow-md rounded-full p-1 text-lg absolute left-0 top-1/2 -translate-y-1/2 hidden md:block z-10"
            >
                <FaAngleLeft />
            </button>

            <button
                onClick={scrollRight}
                className="bg-white shadow-md rounded-full p-1 text-lg absolute right-0 top-1/2 -translate-y-1/2 hidden md:block z-10"
            >
                <FaAngleRight />
            </button>

            <div
                ref={scrollElement}
                className="flex items-stretch gap-3 sm:gap-4 md:gap-6 overflow-x-scroll scrollbar-none scroll-smooth pb-2"
            >
                {loading ? (
                    <p>Loading...</p>
                ) : (
                    data.map((product, index) => (
                        <Link
                            to={`product/${product?._id}`}
                            key={index}
                            className="min-w-[220px] sm:min-w-[240px] md:min-w-[260px] lg:min-w-[280px] max-w-[90%] bg-white rounded-md shadow hover:shadow-lg transition-transform hover:scale-105 cursor-pointer"
                        >
                            {/* Image Section */}
                            <div className="bg-gray-100 h-48 flex items-center justify-center relative">
                                <img
                                    className="h-36 object-contain"
                                    src={product.productImage[0]}
                                    alt={product.productName || 'Product Image'}
                                />
                                <span className="absolute top-2 left-2 bg-red-600 text-white text-xs px-2 py-0.5 rounded">
                                    {Math.round(((product.price - product.sellingPrice) / product.price) * 100)}% OFF
                                </span>
                            </div>

                            {/* Content */}
                            <div className="grid p-4 gap-2">
                                <h2 className="font-medium text-sm sm:text-base truncate text-black">
                                    {product?.productName}
                                </h2>
                                <p className="text-xs text-gray-500 capitalize">{product?.category}</p>

                                <div className="flex gap-2 items-center">
                                    <p className="text-red-600 font-semibold text-xs sm:text-sm">
                                        {DisplayNepaliCurrency(product.sellingPrice)}
                                    </p>
                                    <p className="text-gray-400 font-medium text-xs line-through">
                                        {DisplayNepaliCurrency(product.price)}
                                    </p>
                                </div>

                                <button
                                    onClick={(e) => handleAddToCart(e, product?._id)}
                                    className="bg-orange-500 hover:bg-orange-600 text-white text-xs px-3 py-1 rounded mt-1"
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

export default VerticalCardProduct;
