import React, { useContext, useEffect, useRef, useState } from 'react';
import FetchCategoryWiseProduct from '../helpers/FetchCategoryWiseProduct';
import DisplayNepaliCurrency from '../helpers/DisplayCurrency';
import { FaAngleLeft, FaAngleRight } from 'react-icons/fa6';
import { Link,useNavigate } from 'react-router-dom';
import addToCart from '../helpers/AddToCart';
import Context from '../ContextAPI';
import { setUserDetails } from "../Store/userSlice";
import { useSelector } from 'react-redux';



const HorizontalCardProduct = ({ category, heading }) => {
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

            {/* Scroll Buttons for Tablet/Desktop only */}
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

            {/* Product List */}
            <div
                ref={scrollElement}
                className="flex items-center gap-3 sm:gap-4 md:gap-6 overflow-x-scroll scrollbar-none scroll-smooth pb-2"
            >
                {loading ? (
                    <p>Loading...</p>
                ) : (
                    data.map((product, index) => {
                        const discountPercentage = Math.round(
                            ((product.price - product.sellingPrice) / product.price) * 100
                        );

                        return (
                            <Link
                                to={`product/${product?._id}`}
                                key={index}
                                className="min-w-[220px] sm:min-w-[250px] md:min-w-[300px] lg:min-w-[320px] max-w-[90%] sm:max-w-[280px] md:max-w-[320px] h-40 bg-white rounded-md shadow hover:shadow-lg hover:scale-105 transition-transform flex overflow-hidden relative"
                            >
                                {/* Discount Tag */}
                                <span className="absolute top-2 left-2 bg-red-600 text-white text-xs px-2 py-0.5 rounded shadow">
                                    {discountPercentage}% OFF
                                </span>

                                {/* Image Box */}
                                <div className="bg-gray-100 h-full p-2 min-w-[90px] sm:min-w-[110px] md:min-w-[130px] flex items-center justify-center">
                                    <img
                                        className="h-full object-contain transition-transform hover:scale-110"
                                        src={product.productImage[0]}
                                        alt={product.productName || 'Product Image'}
                                    />
                                </div>

                                {/* Details */}
                                <div className="flex flex-col justify-between p-3 w-full">
                                    <div>
                                        <h2 className="font-semibold text-sm sm:text-base truncate text-black">
                                            {product?.productName}
                                        </h2>
                                        <p className="text-xs text-gray-500 capitalize">
                                            {product?.category}
                                        </p>
                                    </div>

                                    <div className="flex gap-2 items-center mt-2">
                                        <p className="text-red-600 font-semibold text-xs sm:text-sm">
                                            {DisplayNepaliCurrency(product.sellingPrice)}
                                        </p>
                                        <p className="text-gray-400 font-medium text-xs line-through">
                                            {DisplayNepaliCurrency(product.price)}
                                        </p>
                                    </div>

                                    <button
                                        onClick={(e) => handleAddToCart(e, product?._id)}
                                        className="bg-orange-500 hover:bg-orange-600 text-white text-xs px-3 py-1 rounded mt-2"
                                    >
                                        Add to Cart
                                    </button>
                                </div>
                            </Link>
                        );
                    })
                )}
            </div>
        </div>
    );
};

export default HorizontalCardProduct;
