import React, { useEffect, useState } from 'react';
import Summaryapi from '../common';
import { Link } from 'react-router-dom';

const CategoryList = () => {
    const [categoryProduct, setCategoryProduct] = useState([]);
    const [loading, setLoading] = useState(false);
 // Array to show loading skeletons (13 placeholders)
    const categoryLoading = new Array(13).fill(null);
 // Function to fetch category products from API
    const fetchCategoryProduct = async () => {
        setLoading(true); //   Start loadings
        try {
            const response = await fetch(Summaryapi.categoryProduct.url);
            const dataResponse = await response.json();
            setCategoryProduct(dataResponse.data);
        } catch (error) {
            console.error("Error fetching category products:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCategoryProduct();
    }, []);

    return (
        <div className="w-full px-2 sm:px-4 py-4">
            <div className="flex items-center gap-4 overflow-x-auto scrollbar-none scroll-smooth whitespace-nowrap">

                {/* Loading Skeletons */}
                {loading ? (
                    categoryLoading.map((_, index) => (
                        <div
                            key={`categoryLoading-${index}`}
                            className="h-16 w-16 sm:h-20 sm:w-20 rounded-full bg-slate-200 animate-pulse shrink-0"
                        />
                    ))
                ) : (
                    categoryProduct.map((product) => (
                        <Link
                            to={`/product-category?category=${product?.category}`}
                            className="flex flex-col items-center text-center shrink-0"
                            key={product.category}
                        >
                            {/* Category Image */}
                            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full p-2 bg-slate-200 flex items-center justify-center overflow-hidden">
                                <img
                                    src={product.productImage[0]}
                                    alt={product.category}
                                    className="h-full object-contain mix-blend-multiply transition-transform duration-300 hover:scale-110"
                                />
                            </div>
                            {/* Category Text */}
                            <p className="text-xs sm:text-sm mt-1 capitalize">
                                {product?.category}
                            </p>
                        </Link>
                    ))
                )}
            </div>
        </div>
    );
};

export default CategoryList;
