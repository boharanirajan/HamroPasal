import React, { useContext, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import FetchSimilarProducts from '../helpers/FetchSimilarProducts';
import DisplayNepaliCurrency from '../helpers/DisplayCurrency';
import addToCart from '../helpers/AddToCart';
import Context from '../ContextAPI';
import scrollTop from '../helpers/ScrollTop';

const SimilarProductsDisplay = ({ productId, userId, heading = "Similar Products" }) => {
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const { fetchUserAddToCart } = useContext(Context);

    const handleAddToCart = async (e, id) => {
        e.preventDefault();
        await addToCart(e, id);
        await fetchUserAddToCart();
    };

    const fetchData = async () => {
        if (!productId || !userId) return;

        setLoading(true);
        setError(null);

        try {
            const similarProducts = await FetchSimilarProducts(productId, userId);

            if (similarProducts.success) {
                setData(similarProducts.data || []);
            } else {
                setError(similarProducts.message || 'Failed to load similar products');
                setData([]);
            }
        } catch (err) {
            setError(err.message);
            setData([]);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, [productId, userId]);

    if (loading) {
        return (
            <div className="container mx-auto px-4 my-6">
                <h2 className="text-2xl font-semibold py-4">{heading}</h2>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                    {[...Array(4)].map((_, index) => (
                        <div key={index} className="bg-white rounded-md shadow animate-pulse">
                            <div className="bg-gray-200 h-48 rounded-t-md"></div>
                            <div className="p-4 space-y-2">
                                <div className="h-4 bg-gray-200 rounded"></div>
                                <div className="h-3 bg-gray-200 rounded w-3/4"></div>
                                <div className="h-6 bg-gray-200 rounded w-1/2"></div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="container mx-auto px-4 my-6">
                <h2 className="text-2xl font-semibold py-4">{heading}</h2>
                <div className="text-center py-8 text-gray-500">
                    Unable to load similar products.
                </div>
            </div>
        );
    }

    if (!data.length) return null;

    return (
        <div className="container mx-auto px-4 my-6 overflow-x-auto scrollbar-none">
            <h2 className="text-2xl font-semibold py-4">{heading}</h2>

            <div onClick={scrollTop} className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {data.map((product, index) => (
                    <Link
                        to={`/product/${product?._id}`}
                        key={product?._id || index}
                        className="w-full bg-white rounded-md shadow hover:shadow-lg transition-transform hover:scale-105 cursor-pointer"
                    >
                        <div className="bg-gray-100 h-48 flex items-center justify-center relative">
                            <img
                                className="h-36 object-contain"
                                src={product.productImage?.[0] || '/placeholder.jpg'}
                                alt={product.productName || 'Product Image'}
                            />
                            {product.price && product.sellingPrice && (
                                <span className="absolute top-2 left-2 bg-red-600 text-white text-xs px-2 py-0.5 rounded">
                                    {Math.round(((product.price - product.sellingPrice) / product.price) * 100)}% OFF
                                </span>
                            )}
                        </div>

                        <div className="p-4 grid gap-2">
                            <h3 className="font-medium text-sm md:text-base line-clamp-2 text-black">
                                {product?.productName}
                            </h3>
                            <p className="text-xs text-gray-500 capitalize">{product?.category}</p>

                            <div className="flex gap-2 items-center">
                                <p className="text-red-600 font-semibold text-sm">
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
                ))}
            </div>
        </div>
    );
};

export default SimilarProductsDisplay;
