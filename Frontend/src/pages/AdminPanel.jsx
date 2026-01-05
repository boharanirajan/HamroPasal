// import React, { useEffect } from 'react';
import { useEffect } from 'react';
import { useSelector } from 'react-redux';
import { FaCircleUser } from "react-icons/fa6";
import { Link, Outlet, useNavigate, useLocation } from 'react-router-dom';
import ROLE from '../common/Role';

const AdminPanel = () => {
  const user = useSelector(state => state?.user?.user);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (user?.role !== ROLE.ADMIN) {
      navigate("/admin-panel");
    }
  }, [user]);

  // Active link checker
  const isActive = (path) => location.pathname.includes(path);

  return (
    <div className="min-h-[calc(100vh-120px)] flex bg-gradient-to-br from-gray-50 to-blue-50">
      {/* Sidebar */}
      <aside className="bg-white w-full max-w-64 shadow-md border-r border-gray-200 p-4 rounded-tr-xl rounded-br-xl">
        {/* User Info */}
        <div className="flex flex-col items-center mb-6">
          <div className="w-24 h-24 rounded-full overflow-hidden shadow-lg">
            {user?.profilePic ? (
              <img
                src={user.profilePic}
                alt="profile"
                className="w-full h-full object-cover"
              />
            ) : (
              <FaCircleUser className="w-full h-full text-gray-400" />
            )}
          </div>
          <div className="text-center mt-3">
           
            <p className="capitalize font-semibold text-blue-700">{user?.name}</p>
            <p className="text-sm text-gray-500">{user?.role}</p>
          </div>
        </div>

        {/* Navigation */}
        <nav className="space-y-2">
          <Link
            to="all-user"
            className={`block px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
              isActive("all-user")
                ? "bg-blue-600 text-white shadow"
                : "text-gray-700 hover:bg-blue-100"
            }`}
          >
             All Users
          </Link>
          <Link
            to="all-products"
            className={`block px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
              isActive("all-products")
                ? "bg-blue-600 text-white shadow"
                : "text-gray-700 hover:bg-blue-100"
            }`}
          >
             All Products
          </Link>
          <Link
            to="all-order"
            className={`block px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
              isActive("all-order")
                ? "bg-blue-600 text-white shadow"
                : "text-gray-700 hover:bg-blue-100"
            }`}
          >
            All Orders
          </Link>
           <Link
            to="all-queries"
            className={`block px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
              isActive("all-queries")
                ? "bg-blue-600 text-white shadow"
                : "text-gray-700 hover:bg-blue-100"
            }`}
          >
            All Queries
          </Link>
           <Link
            to="all-reviews"
            className={`block px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
              isActive("all-reviews")
                ? "bg-blue-600 text-white shadow"
                : "text-gray-700 hover:bg-blue-100"
            }`}
          >
            All Reviews
          </Link>
        </nav>

      </aside>

      {/* Main Content */}
      <main className="w-full p-6">
        <div className="bg-white rounded-lg shadow-md p-4 min-h-[calc(100vh-160px)]">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default AdminPanel;
