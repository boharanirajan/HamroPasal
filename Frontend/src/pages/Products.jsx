import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { FaFilter, FaTimes, FaChevronDown, FaChevronUp } from 'react-icons/fa';
import productCategory from '../helpers/ProductCategory';
import Summaryapi from '../common';
import ProductCard from '../components/ProductCard';

const Products = () => {
  // State management
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [sortByPrice, setSortByPrice] = useState("");
  const [categoryState, setCategoryState] = useState({});
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [expandedSections, setExpandedSections] = useState({
    sort: false,
    category: false
  });
  
  // Navigation and routing
  const navigate = useNavigate();
  const location = useLocation();

  // Read the  categories from URL
  const queryParams = new URLSearchParams(location.search);
  //  // Extract selected categories from URL as category 
  const selectedCategories = queryParams.getAll("category");

  // Initialize category state from URL on mount
  useEffect(() => {
    const initialCategoryState = productCategory.reduce((acc, cat) => {
       // acc → accumulator object that stores checkbox state
    // cat → current category object in each iteration and get category 
      acc[cat.value] = selectedCategories.includes(cat.value);
      return acc;
    }, {});
    setCategoryState(initialCategoryState);
  }, []);

  // Update URL when categories change
  useEffect(() => {
    const selected = Object.entries(categoryState) // converts your category state object into an array
      .filter(([_, checked]) => checked)   //-i   only the categories that are checked
      .map(([key]) => `category=${encodeURIComponent(key)}`);  //converts each selected category key into a query string

    const query = selected.length ? `?${selected.join('&')}` : '';  // Joins multiple categories ? any secteted category 
    navigate(`/product-category${query}`, { replace: true });
  }, [categoryState]);

  // Fetch products when URL changes
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const response = await fetch(Summaryapi.filterProduct.url, {
          method: Summaryapi.filterProduct.method,
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ category: selectedCategories }),
        });
        const result = await response.json();
        setProducts(result.success ? result.data : []);
      } catch (err) {
        console.error("Fetch error:", err);
        setProducts([]);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [location.search]); // runs every time the query string changes

  //  Sort products when sortByPrice changes
  useEffect(() => {
    if (sortByPrice === 'asc') {
      setProducts(prev => [...prev].sort((a, b) => a.sellingPrice - b.sellingPrice));
    } else if (sortByPrice === 'dsc') {
      setProducts(prev => [...prev].sort((a, b) => b.sellingPrice - a.sellingPrice));
    }
  }, [sortByPrice]);

  // Handle category checkbox changes
  const handleCategoryChange = (e) => {
    const { value, checked } = e.target;
    setCategoryState(prev => ({ ...prev, [value]: checked }));
  };

  // Toggle mobile filter sections
  const toggleSection = (section) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  // Close mobile filters after applying
  const applyMobileFilters = () => {
    setMobileFiltersOpen(false);
  };

  // Reset all filters
  const clearAllFilters = () => {
    setSortByPrice("");
    const resetCategories = Object.keys(categoryState).reduce((acc, key) => {
      acc[key] = false;
      return acc;
    }, {});
    setCategoryState(resetCategories);
  };

  return (
    <div className="w-full min-h-screen bg-gray-50 pt-4 px-2 md:px-6">
      {/* Mobile Filter Bar - Sticky at top */}
      <div className="lg:hidden flex items-center justify-between mb-4 p-3 bg-white shadow-sm rounded-lg 
      sticky top-0 z-30">
        <button 
          onClick={() => setMobileFiltersOpen(true)}
          className="flex items-center gap-2 text-blue-600 font-medium px-3 py-2 rounded-lg hover:bg-blue-50 
          transition-colors"
        >
          <FaFilter className="text-sm" />
          <span>Filters</span>
        </button>
        
        <div className="flex items-center gap-2">
          <select 
            value={sortByPrice}
            onChange={(e) => setSortByPrice(e.target.value)}
            className="border-none bg-blue-50 py-2 px-3 rounded-lg focus:outline-none
             text-gray-700 focus:ring-2 focus:ring-blue-300"
          >
            <option value="">Sort By</option>
            <option value="asc">Price: Low to High</option>
            <option value="dsc">Price: High to Low</option>
          </select>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Mobile Filter Modal */}
        {mobileFiltersOpen && (
          <div className="fixed inset-0 z-50 flex">
            <div 
              className="fixed inset-0 bg-white  bg-opacity-50 transition-opacity"
              onClick={() => setMobileFiltersOpen(false)}
            />
            
            <div className="relative ml-auto w-full max-w-xs h-full bg-white shadow-xl transform 
            transition-transform duration-300 ease-in-out">
              <div className="flex justify-between items-center p-4 border-b">
                <h3 className="text-lg font-bold text-gray-800">Filters</h3>
                <button 
                  onClick={() => setMobileFiltersOpen(false)}
                  className="text-white-500 hover:text-white-700 transition-colors"
                >
                  <FaTimes className="text-xl" />
                </button>
              </div>
              
              <div className="overflow-y-auto h-[calc(100%-60px)] p-4">
                {/* Category Section */}
                <div className="border-b border-gray-100 py-4">
                  <button 
                    className="flex justify-between items-center w-full py-2"
                    onClick={() => toggleSection('category')}
                  >
                    <span className="font-medium text-gray-800">Categories</span>
                    {expandedSections.category ? 
                      <FaChevronUp className="text-gray-500" /> : 
                      <FaChevronDown className="text-gray-500" />
                    }
                  </button>
                  
                  {expandedSections.category && (
                    <div className="mt-3 space-y-3 pl-1">
                      {productCategory.map(cat => (
                        <label 
                          key={cat.value} 
                          className="flex items-center gap-3 py-1.5"
                        >
                          <input
                            type="checkbox"
                            value={cat.value}
                            checked={categoryState[cat.value] || false}
                            onChange={handleCategoryChange}
                            className="h-4 w-4 rounded text-blue-600 focus:ring-blue-500"
                          />
                          <span className="text-gray-700">{cat.label}</span>
                        </label>
                      ))}
                    </div>
                  )}
                </div>
              </div>
              
              <div className="absolute bottom-0 left-0 right-0 p-4 bg-white border-t border-gray-200 flex gap-3">
                <button 
                  onClick={clearAllFilters}
                  className="flex-1 py-3 border border-gray-300 rounded-lg font-medium text-gray-700 hover:bg-gray-50 transition-colors"
                >
                  Clear All
                </button>
                <button 
                  onClick={applyMobileFilters}
                  className="flex-1 py-3 bg-red-600 text-white rounded-lg font-medium hover:bg-red-700 transition-colors"
                >
                  Apply Filters
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Desktop Filter Sidebar - Sticky on scroll */}
        <div className="hidden  bg-white rounded-xl shadow-sm p-5 h-fit lg:w-[280px] sticky top-4 self-start">
          <div className="flex justify-between items-center mb-5 pb-3 border-b border-gray-100">
            <h3 className="text-xl font-bold text-gray-900">Filters</h3>
            <button 
              onClick={clearAllFilters}
              className="text-blue-600 text-sm hover:text-blue-800 transition-colors"
            >
              Clear All
            </button>
          </div>

          {/* Categories Section */}
          <div className="mb-6">
            <h4 className="font-semibold text-white mb-3">Categories</h4>
            <div className="space-y-3 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
              {productCategory.map(cat => (
                <label 
                  key={cat.value} 
                  className="flex items-center gap-3 py-2 px-2 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <input
                    type="checkbox"
                    value={cat.value}
                    checked={categoryState[cat.value] || false}
                    onChange={handleCategoryChange}
                    className="h-4 w-4 rounded text-blue-600 focus:ring-blue-500"
                  />
                  <span className="text-gray-700">{cat.label}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Price Sorting */}
          <div className="pt-4 border-t border-gray-100">
            <h4 className="font-semibold text-gray-800 mb-3">Sort By Price</h4>
            <div className="space-y-2">
              <label className="flex items-center gap-3 py-1.5 px-2 rounded-lg hover:bg-gray-50">
                <input
                  type="radio"
                  name="priceSort"
                  value=""
                  checked={sortByPrice === ""}
                  onChange={() => setSortByPrice("")}
                  className="h-4 w-4 text-blue-600 focus:ring-blue-500"
                />
                <span className="text-gray-700">Default</span>
              </label>
              <label className="flex items-center gap-3 py-1.5 px-2 rounded-lg hover:bg-gray-50">
                <input
                  type="radio"
                  name="priceSort"
                  value="asc"
                  checked={sortByPrice === "asc"}
                  onChange={() => setSortByPrice("asc")}
                  className="h-4 w-4 text-blue-600 focus:ring-blue-500"
                />
                <span className="text-gray-700">Price: Low to High</span>
              </label>
              <label className="flex items-center gap-3 py-1.5 px-2 rounded-lg hover:bg-gray-50">
                <input
                  type="radio"
                  name="priceSort"
                  value="dsc"
                  checked={sortByPrice === "dsc"}
                  onChange={() => setSortByPrice("dsc")}
                  className="h-4 w-4 text-blue-600 focus:ring-blue-500"
                />
                <span className="text-gray-700">Price: High to Low</span>
              </label>
            </div>
          </div>
        </div>

        {/* Products Section - Scrollable content */}
        <div className="flex-1">
          {/* Desktop Header - Sticky below navbar */}
          <div className="hidden lg:flex justify-between items-center mb-6 p-4 bg-white rounded-xl shadow-sm sticky top-4 z-20">
            <h2 className="text-2xl font-bold text-gray-900">
              {selectedCategories.length > 0
                ? `Filtered Products (${products.length})`
                : "All Products"}
            </h2>
            <div className="flex items-center gap-4">
              <span className="text-gray-600 font-medium">Sort By:</span>
              <select 
                value={sortByPrice}
                onChange={(e) => setSortByPrice(e.target.value)}
                className="border border-gray-300 py-2 px-4 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-300 text-gray-700"
              >
                <option value="">Select option</option>
                <option value="asc">Price: Low to High</option>
                <option value="dsc">Price: High to Low</option>
              </select>
            </div>
          </div>

          {/* Products Grid */}
          {loading ? (
            <div className="flex justify-center items-center min-h-[300px]">
              <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
            </div>
          ) : products.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-5">
              {products.map(product => (
                <ProductCard 
                  key={product._id} 
                  product={product}
                  className="transition-transform hover:scale-[1.03] duration-300"
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-16 bg-white rounded-xl shadow-sm">
              <div className="bg-gray-200 border-2 border-dashed rounded-xl w-16 h-16 mx-auto mb-4" />
              <p className="text-gray-600 text-lg mb-2">No products found</p>
              <p className="text-gray-500 max-w-md mx-auto mb-6">
                Try adjusting your filters to find what you're looking for
              </p>
              <button 
                onClick={clearAllFilters}
                className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                Reset All Filters
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Products;