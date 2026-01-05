import React, { useEffect, useState, useRef } from 'react';
import Summaryapi from '../common';
import { toast } from 'react-toastify';
import moment from 'moment';
import { FaRegEdit, FaArrowUp } from "react-icons/fa";
import ChangeRole from '../components/ChangeRole';
import { AiFillDelete } from "react-icons/ai";

const AllUser = () => {
  const [allUser, setAllUser] = useState([]);
  const [openChangeRole, setOpenChangeRole] = useState(false);
  const [updateUserDetails, setUpdateUserDetails] = useState({
    email: "",
    name: "",
    role: "",
    _id: "",
  });
  const [loading, setLoading] = useState(true);
  const [showTopButton, setShowTopButton] = useState(false);
  const containerRef = useRef(null);

  const fetchAllUsers = async () => {
    try {
      setLoading(true);
      const fetchData = await fetch(Summaryapi.allUser.url, {
        method: Summaryapi.allUser.method,
        credentials: 'include'
      });
      const dataResponse = await fetchData.json();

      if (dataResponse.success) {
        setAllUser(dataResponse.data);
      } else {
        toast.error(dataResponse.message || 'Failed to fetch users');
      }
    } catch (error) {
      toast.error(error.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteUser = async (userId) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this user?");
    if (!confirmDelete) return;

    try {
      const response = await fetch(`${Summaryapi.deleteUser.url}/${userId}`, {
        method: Summaryapi.deleteUser.method,
        credentials: 'include',
      });

      const result = await response.json();

      if (result.success) {
        toast.success(result.message || "User deleted successfully");
        fetchAllUsers();
      } else {
        toast.error(result.message || "Failed to delete user");
      }
    } catch (err) {
      toast.error(err.message || "Something went wrong");
    }
  };

  const scrollToTop = () => {
    if (containerRef.current) {
      containerRef.current.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    }
  };

  useEffect(() => {
    fetchAllUsers();
  }, []);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handleScroll = () => {
      setShowTopButton(container.scrollTop > 300);
    };

    container.addEventListener('scroll', handleScroll);
    return () => container.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div 
      ref={containerRef}
      className="bg-white p-4 h-[calc(100vh-100px)] overflow-y-auto scrollbar-thin scrollbar-thumb-gray-400 scrollbar-track-gray-100 relative"
    >
      {/* Back to top button */}
      {showTopButton && (
        <button 
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 z-20 bg-gray-800 text-white p-3 rounded-full shadow-lg hover:bg-gray-700 transition-all duration-300 flex items-center justify-center"
          aria-label="Scroll to top"
        >
          <FaArrowUp className="text-lg" />
        </button>
      )}

      {loading ? (
        <div className="flex justify-center items-center h-full">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-gray-900"></div>
        </div>
      ) : (
        <>
          {/* Horizontal scroll wrapper for the table */}
          <div className="w-full overflow-x-auto">
            {/* Table */}
            <table className="w-full min-w-[700px] border-collapse text-sm sm:text-base rounded-lg overflow-hidden">
              {/* Sticky header */}
              <thead className="bg-gradient-to-r from-gray-800 to-gray-900 text-white sticky top-0 z-10">
                <tr>
                  <th className="p-3 text-left">S.N</th>
                  <th className="p-3 text-left">Name</th>
                  <th className="p-3 text-left hidden sm:table-cell">Address</th>
                  <th className="p-3 text-left">Email</th>
                  <th className="p-3 text-left">Role</th>
                  <th className="p-3 text-left hidden md:table-cell">Created Date</th>
                  <th className="p-3 text-left">Action</th>
                </tr>
              </thead>

              <tbody>
                {allUser.length === 0 ? (
                  <tr>
                    <td colSpan="7" className="p-4 text-center text-gray-500">
                      No users found
                    </td>
                  </tr>
                ) : (
                  allUser.map((element, index) => (
                    <tr 
                      key={element._id || index} 
                      className={`border-b hover:bg-gray-50 transition-colors ${index % 2 === 0 ? 'bg-gray-50' : 'bg-white'}`}
                    >
                      <td className="p-3">{index + 1}</td>
                      <td className="p-3 font-medium">{element.name}</td>
                      <td className="p-3 hidden sm:table-cell">{element.address || 'N/A'}</td>
                      <td className="p-3 text-blue-600">{element.email}</td>
                      <td className="p-3">
                        <span className={`px-2 py-1 rounded-full text-xs ${
                          element.role === 'ADMIN' 
                            ? 'bg-purple-100 text-purple-800' 
                            : 'bg-green-100 text-green-800'
                        }`}>
                          {element.role}
                        </span>
                      </td>
                      <td className="p-3 hidden md:table-cell text-gray-500">
                        {moment(element.createdAt).format('MMM DD, YYYY')}
                      </td>
                      <td className="p-3 flex gap-2 items-center">
                        <button
                          onClick={() => {
                            setUpdateUserDetails(element);
                            setOpenChangeRole(true);
                          }}
                          className="p-2 rounded-lg hover:bg-yellow-100 bg-yellow-50 text-yellow-600 transition shadow-sm"
                          aria-label={`Edit role for ${element.name}`}
                        >
                          <FaRegEdit />
                        </button>
                        <button
                          onClick={() => handleDeleteUser(element._id)}
                          className="p-2 rounded-lg bg-red-50 hover:bg-red-100 text-red-600 transition shadow-sm"
                          aria-label={`Delete user ${element.name}`}
                        >
                          <AiFillDelete />
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* Mobile friendly cards */}
          <div className="sm:hidden mt-4 space-y-3">
            {allUser.map(user => (
              <div 
                key={user._id} 
                className="border rounded-lg p-4 bg-white shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="flex justify-between items-start">
                  <div>
                    <div className="font-medium text-gray-900">{user.name}</div>
                    <div className="text-blue-600 text-sm mt-1">{user.email}</div>
                  </div>
                  <span className={`px-2 py-1 rounded-full text-xs ${
                    user.role === 'ADMIN' 
                      ? 'bg-purple-100 text-purple-800' 
                      : 'bg-green-100 text-green-800'
                  }`}>
                    {user.role}
                  </span>
                </div>
                
                <div className="mt-3 text-sm text-gray-600">
                  <div><span className="font-medium">Address:</span> {user.address || 'N/A'}</div>
                  <div className="mt-1"><span className="font-medium">Created:</span> {moment(user.createdAt).format('MMM DD, YYYY')}</div>
                </div>
                
                <div className="flex gap-3 mt-3">
                  <button
                    onClick={() => {
                      setUpdateUserDetails(user);
                      setOpenChangeRole(true);
                    }}
                    className="flex-1 py-2 rounded-lg bg-yellow-50 hover:bg-yellow-100 text-yellow-600 transition flex items-center justify-center gap-2"
                  >
                    <FaRegEdit /> Edit
                  </button>
                  <button
                    onClick={() => handleDeleteUser(user._id)}
                    className="flex-1 py-2 rounded-lg bg-red-50 hover:bg-red-100 text-red-600 transition flex items-center justify-center gap-2"
                  >
                    <AiFillDelete /> Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {openChangeRole && (
        <ChangeRole
          onClose={() => setOpenChangeRole(false)}
          name={updateUserDetails.name}
          email={updateUserDetails.email}
          role={updateUserDetails.role}
          userId={updateUserDetails._id}
          callFunc={fetchAllUsers}
        />
      )}
    </div>
  );
};

export default AllUser;