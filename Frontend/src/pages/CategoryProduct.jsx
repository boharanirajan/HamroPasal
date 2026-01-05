import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { FaFilter, FaTimes, FaChevronDown, FaChevronUp } from 'react-icons/fa';
import productCategory from '../helpers/ProductCategory';
import Summaryapi from '../common';
import ProductCard from '../components/ProductCard';

const CategoryProduct = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [sortByPrice, setSortByPrice] = useState("");
  const [categoryState, setCategoryState] = useState({});
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [expandedSections, setExpandedSections] = useState({
    sort: false,
    category: false
  });
  const navigate = useNavigate();
  const location = useLocation();

  // Parse categories from URL
  const queryParams = new URLSearchParams(location.search);
  const selectedCategories = queryParams.getAll("category");

  // // Initialize category checkbox state from URL parameters
  useEffect(() => {
    const initialCategoryState = productCategory.reduce((acc, cat) => {
      acc[cat.value] = selectedCategories.includes(cat.value); //Check selected categories
      return acc;
    }, {});
    setCategoryState(initialCategoryState);  // Set initial category state
  }, []);

 // Update URL query parameters when category selection changes
  useEffect(() => {
    const selected = Object.entries(categoryState)
      .filter(([_, checked]) => checked)  // Get checked categories
      .map(([key]) => `category=${encodeURIComponent(key)}`);

    const query = selected.length ? `?${selected.join('&')}` : ''; // Create URL query
    navigate(`/product-category${query}`, { replace: true });// Update URL without reload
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
  }, [location.search]);

  // Sort when sortByPrice changes
  useEffect(() => {
    if (sortByPrice === 'asc') {
      setProducts(prev => [...prev].sort((a, b) => a.sellingPrice - b.sellingPrice));
    } else if (sortByPrice === 'dsc') {
      setProducts(prev => [...prev].sort((a, b) => b.sellingPrice - a.sellingPrice));
    }
  }, [sortByPrice]);
// Handle checkbox changes and update category state
  const handleCategoryChange = (e) => {
    const { value, checked } = e.target;  // Get checkbox value and checked status 
    setCategoryState(prev => ({ ...prev, [value]: checked }));  // Update state for that category
  };
// Toggle expand/collapse state for filter sections
  const toggleSection = (section) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]  // Toggle the specified section
    }));
  };
// Close mobile filter panel after applying filters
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
      {/* Mobile Filter Bar */}
      <div className="lg:hidden flex items-center justify-between mb-4 p-3 bg-white shadow-sm rounded sticky top-0 z-10">
        <button 
          onClick={() => setMobileFiltersOpen(true)}
          className="flex items-center gap-2 text-blue-600 font-medium"
        >
          <FaFilter className="text-sm" />
          <span>Filters</span>
        </button>
        
        <div className="flex items-center gap-4">
          <select 
            value={sortByPrice}
            onChange={(e) => setSortByPrice(e.target.value)}
            className="border-none bg-transparent focus:outline-none text-gray-600"
          >
            <option value="">Sort By</option>
            <option value="asc">Price: Low to High</option>
            <option value="dsc">Price: High to Low</option>
          </select>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Mobile Filter  */}
        {mobileFiltersOpen && (
          <div className="fixed inset-0 z-50 flex">
            <div 
              className="fixed inset-0 bg-black bg-opacity-50"
              onClick={() => setMobileFiltersOpen(false)}
            />
            
            <div className="relative ml-auto w-full max-w-xs h-full bg-white shadow-xl">
              <div className="flex justify-between items-center p-4 border-b">
                <h3 className="text-lg font-bold">Filters</h3>
                <button 
                  onClick={() => setMobileFiltersOpen(false)}
                  className="text-gray-500"
                >
                  <FaTimes className="text-xl" />
                </button>
              </div>
              
              <div className="overflow-y-auto h-[calc(100%-60px)]">
                
                
                {/* Category Section */}
                <div className="border-b p-4">
                  <button 
                    className="flex justify-between items-center w-full"
                    onClick={() => toggleSection('category')}
                  >
                    <span className="font-medium">Categories</span>
                    {expandedSections.category ? <FaChevronUp /> : <FaChevronDown />}
                  </button>
                  
                  {expandedSections.category && (
                    <div className="mt-3 space-y-2">
                      {productCategory.map(cat => (
                        <label key={cat.value} className="flex items-center gap-2">
                          <input
                            type="checkbox"
                            value={cat.value}
                            checked={categoryState[cat.value] || false}
                            onChange={handleCategoryChange}
                            className="h-4 w-4 rounded"
                          />
                          {cat.label}
                        </label>
                      ))}
                    </div>
                  )}
                </div>
              </div>
              
              <div className="absolute bottom-0 left-0 right-0 p-3 bg-white border-t flex gap-3">
                <button 
                  onClick={clearAllFilters}
                  className="flex-1 py-2 border border-gray-300 rounded font-medium"
                >
                  Clear All
                </button>
                <button 
                  onClick={applyMobileFilters}
                  className="flex-1 py-2 bg-red-600 text-white rounded font-medium"
                >
                  Apply Filters
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Desktop Filter Sidebar */}
        <div className="hidden lg:block bg-white rounded-lg shadow-sm p-5 h-fit w-full lg:w-[250px]">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold">Filters</h3>
            <button 
              onClick={clearAllFilters}
              className="text-blue-600 text-sm"
            >
              Clear All
            </button>
          </div>

          {/* Categories */}
          <div>
            <h4 className="font-medium mb-2">Categories</h4>
            <div className="space-y-2">
              {productCategory.map(cat => (
                <label key={cat.value} className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    value={cat.value}
                    checked={categoryState[cat.value] || false}
                    onChange={handleCategoryChange}
                    className="h-4 w-4 rounded"
                  />
                  {cat.label}
                </label>
              ))}
            </div>
          </div>
        </div>

        {/* Products Section */}
        <div className="flex-1">
          <div className="hidden lg:flex justify-between items-center mb-4">
            <h2 className="text-2xl font-bold">
              {selectedCategories.length > 0
                ? `Products (${products.length})`
                : "All Products"}
            </h2>
            <div className="flex items-center gap-4">
              <span className="text-gray-600">Sort By:</span>
              <select 
                value={sortByPrice}
                onChange={(e) => setSortByPrice(e.target.value)}
                className="border p-2 rounded focus:outline-none"
              >
                <option value="">select</option>
                <option value="asc">Price: Low to High</option>
                <option value="dsc">Price: High to Low</option>
              </select>
            </div>
          </div>

          {loading ? (
            <div className="flex justify-center items-center h-64">
              <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
            </div>
          ) : products.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-4 gap-3">
              {products.map(product => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          ) : (
            <div className="text-center py-10">
              <p className="text-gray-500 text-lg">No products found</p>
              <button 
                onClick={clearAllFilters}
                className="mt-4 px-6 py-2 bg-blue-600 text-white rounded"
              >
                Reset Filters
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CategoryProduct;