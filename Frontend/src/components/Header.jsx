import React, { useState, useEffect, useContext } from 'react';
import Logo from './Logo';
import { FaSearch } from "react-icons/fa";
import { FaCircleUser } from "react-icons/fa6";
import { FaCartArrowDown } from "react-icons/fa";
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import Summaryapi from '../common';
import { toast } from 'react-toastify';
import { setUserDetails } from '../Store/userSlice';
import ROLE from '../common/Role';
import Context from '../ContextAPI';

const Header = () => {
  // Get logged-in user from Redux store
  const user = useSelector(state => state?.user?.user);
  const dispatch = useDispatch();
   // Get cart product count from Context API
  const context = useContext(Context);
  const navigate = useNavigate();
  const location = useLocation();

  const searchParams = new URLSearchParams(location.search);
  const [search, setSearch] = useState(searchParams.get('q') || '');
  const [menuDisplay, setMenuDisplay] = useState(false);

  const handleSearch = (e) => {
    const value = e.target.value;
    setSearch(value);
    if (value.trim()) {
      navigate(`/search?q=${encodeURIComponent(value.trim())}`);
    } else {
      navigate('/search');
    }
  };

  const handleLogOut = async () => {
    const res = await fetch(Summaryapi.logOut_user.url, {
      method: Summaryapi.logOut_user.method,
      credentials: 'include',
    });

    const data = await res.json();

    if (data.success) {
      toast.success(data.message);
      dispatch(setUserDetails(null));
      navigate('/');
    } else if (data.error) {
      toast.error(data.message);
    }
  };
 // Close profile menu when clicking outside
  useEffect(() => {
    const closeMenu = () => setMenuDisplay(false);
    window.addEventListener('click', closeMenu);
    return () => window.removeEventListener('click', closeMenu);
  }, []);
 // Toggle profile dropdown
  const handleProfileClick = (e) => {
    e.stopPropagation();
    setMenuDisplay(prev => !prev);
  };
 // Close menu when clicking a link
  const handleLinkClick = (e) => {
    e.stopPropagation();
    setMenuDisplay(false);
  };
 // Check active route
  const isActive = (path) => location.pathname === path;

  return (
    <header className='shadow-md bg-white fixed w-full z-50'>
      <div className='max-w-7xl mx-auto px-4 py-2 flex flex-col md:flex-row items-center gap-4'>

        {/* Top Section: Logo & Search */}
        <div className='flex items-center justify-between w-full md:w-auto gap-4'>
          <Link to="/">
            <Logo width={120} />
          </Link>

          <div className="flex w-full md:w-[500px] lg:w-[600px] border border-yellow-500 rounded-full overflow-hidden">
            <input
              type="text"
              value={search}
              onChange={handleSearch}
              placeholder="Search products here..."
              className="flex-grow px-4 py-2 text-sm outline-none"
            />
            <button className="bg-yellow-500 text-white px-5 flex items-center justify-center text-lg hover:bg-yellow-600 transition">
              <FaSearch />
            </button>
          </div>
        </div>

        {/* Bottom Section: Nav + Actions */}
        <div className='ml-16 flex items-center justify-between w-full gap-4 flex-wrap'>

         {/* Nav Links */}
        <nav className="flex gap-12 text-sm font-medium text-gray-700">
          {/* Highlight current route and add hover effect */}
          <Link
            to="/products"
            className={`${isActive('/products') && 'text-yellow-600 font-semibold'} hover:text-yellow-600`}
          >
            Products
          </Link>

          <Link
            to="/contact"
            className={`${isActive('/contact') && 'text-yellow-600 font-semibold'} hover:text-yellow-600`}
          >
            Contact Us
          </Link>

          <Link
            to="/about"
            className={`${isActive('/about') && 'text-yellow-600 font-semibold'} hover:text-yellow-600`}
          >
            About Us
          </Link>
        </nav>


          {/* Right Icons */}
          <div className='flex items-center gap-4'>

            {/* Cart */}
            {user?._id && (
              <Link to="/cart" className="relative text-2xl text-gray-700 hover:text-yellow-600">
                <FaCartArrowDown />
                <div className="absolute -top-2 -right-3 h-5 w-5 rounded-full bg-yellow-500 text-white
                 text-xs flex items-center justify-center">
                  {context?.cartProductCount || 0}
                </div>
              </Link>
            )}

            {/* Profile */}
            {user?._id && (
              <div className="relative">
                <div onClick={handleProfileClick} className="cursor-pointer">
                  {user?.profilePic ? (
                    <img src={user.profilePic} alt="profile" className="w-10 h-10 rounded-full object-cover" />
                  ) : (
                    <FaCircleUser className="w-10 h-10 text-gray-700" />
                  )}
                </div>

                {menuDisplay && (
                  <div onClick={(e) => e.stopPropagation()} className="absolute right-0 top-12 bg-white shadow-md rounded-md py-2 w-40 z-50">
                    <nav className="text-sm text-gray-700">
                      {user?.role === ROLE.ADMIN && (
                        <Link to="/admin-panel/all-products" className="block px-4 py-2 hover:bg-gray-100" onClick={handleLinkClick}>
                          Admin Panel
                        </Link>
                      )}
                      <Link to="/order" className="block px-4 py-2 hover:bg-gray-100" onClick={handleLinkClick}>Order</Link>
                      <Link to="/profile" className="block px-4 py-2 hover:bg-gray-100" onClick={handleLinkClick}>Profile</Link>
                    </nav>
                  </div>
                )}
              </div>
            )}

            {/* Login / Logout */}
            <div>
              {user?._id ? (
                <button onClick={handleLogOut} className="px-5 py-2 rounded-full text-white bg-yellow-500
                 hover:bg-yellow-600 font-medium">
                  LogOut
                </button>
              ) : (
                <Link to="/login" className="px-5 py-2 rounded-full text-white bg-yellow-500
                 hover:bg-yellow-600 font-medium">
                  Login
                </Link>
              )}
            </div>

          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
