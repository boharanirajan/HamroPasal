import React, { useEffect, useState, useRef } from 'react';
import { FaTrash, FaArrowUp, FaSpinner } from 'react-icons/fa';
import { toast } from 'react-toastify';
import moment from 'moment';
import Summaryapi from '../common';

const AllQueries = () => {
  const [queries, setQueries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState(null);
  const [showTopButton, setShowTopButton] = useState(false);
  const containerRef = useRef(null);

  const fetchQueries = async () => {
    try {
      setLoading(true);
      const response = await fetch(Summaryapi.getUserQueries.url, {
        method: Summaryapi.getUserQueries.method,
        credentials: 'include',
      });

      const data = await response.json();

      if (data.success) {
        setQueries(data.data);
      } else {
        toast.error(data.message || 'Failed to fetch queries');
      }
    } catch (error) {
      toast.error(error.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm('Are you sure you want to delete this query?');
    if (!confirmDelete) return;

    setDeletingId(id);
    try {
      const response = await fetch(`${Summaryapi.deleteQuery.url}${id}`, {
        method: 'DELETE',
        credentials: 'include',
      });

      const result = await response.json();

      if (result.success) {
        toast.success('Query deleted successfully');
        setQueries((prev) => prev.filter((query) => query._id !== id));
      } else {
        toast.error(result.message || 'Failed to delete query');
      }
    } catch (err) {
      toast.error(err.message || 'Something went wrong');
    } finally {
      setDeletingId(null);
    }
  };

  const scrollToTop = () => {
    if (containerRef.current) {
      containerRef.current.scrollTo({
        top: 0,
        behavior: 'smooth',
      });
    }
  };

  useEffect(() => {
    fetchQueries();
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
      {/* Scroll To Top */}
      {showTopButton && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 z-20 bg-gray-800 text-white p-3 rounded-full shadow-lg hover:bg-gray-700 transition-all duration-300 flex items-center justify-center"
          aria-label="Scroll to top"
        >
          <FaArrowUp className="text-lg" />
        </button>
      )}

      <h2 className="text-2xl font-bold mb-4 text-gray-800">User Queries</h2>

      {loading ? (
        <div className="flex justify-center items-center h-[calc(100%-50px)]">
          <FaSpinner className="animate-spin text-4xl text-blue-500" />
        </div>
      ) : (
        <>
          {/* Desktop Table */}
          <div className="hidden sm:block w-full overflow-x-auto">
            <table className="w-full min-w-[700px] border-collapse text-sm sm:text-base rounded-lg overflow-hidden">
              <thead className="bg-gradient-to-r from-gray-800 to-gray-900 text-white sticky top-0 z-10">
                <tr>
                  <th className="p-3 text-left">S.N</th>
                  <th className="p-3 text-left">Name</th>
                  <th className="p-3 text-left">Email</th>
                  <th className="p-3 text-left">Subject</th>
                  <th className="p-3 text-left">Message</th>
                  <th className="p-3 text-left hidden md:table-cell">Submitted</th>
                  <th className="p-3 text-left">Action</th>
                </tr>
              </thead>
              <tbody>
                {queries.length === 0 ? (
                  <tr>
                    <td colSpan="7" className="p-4 text-center text-gray-500">
                      No queries found
                    </td>
                  </tr>
                ) : (
                  queries.map((query, index) => (
                    <tr
                      key={query._id}
                      className={`border-b hover:bg-gray-50 transition-colors ${index % 2 === 0 ? 'bg-gray-50' : 'bg-white'}`}
                    >
                      <td className="p-3">{index + 1}</td>
                      <td className="p-3 font-medium">{query.name}</td>
                      <td className="p-3 text-blue-600">{query.email}</td>
                      <td className="p-3">{query.subject}</td>
                      <td className="p-3 max-w-xs truncate">{query.message}</td>
                      <td className="p-3 hidden md:table-cell text-gray-500">
                        {moment(query.submittedAt).format('MMM DD, YYYY')}
                      </td>
                      <td className="p-3">
                        <button
                          onClick={() => handleDelete(query._id)}
                          disabled={deletingId === query._id}
                          className={`p-2 rounded-lg ${
                            deletingId === query._id
                              ? 'bg-gray-200 cursor-not-allowed'
                              : 'bg-red-50 hover:bg-red-100'
                          } text-red-600 transition shadow-sm`}
                        >
                          {deletingId === query._id ? <FaSpinner className="animate-spin" /> : <FaTrash />}
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* Mobile View */}
          <div className="sm:hidden space-y-3 mt-4">
            {queries.length === 0 ? (
              <div className="text-center py-8 text-gray-500">No queries found</div>
            ) : (
              queries.map((query) => (
                <div key={query._id} className="border rounded-lg p-4 bg-white shadow-sm hover:shadow-md transition-shadow">
                  <div className="flex justify-between items-start">
                    <div>
                      <div className="font-medium text-gray-900">{query.name}</div>
                      <div className="text-blue-600 text-sm mt-1">{query.email}</div>
                    </div>
                    <div className="text-gray-500 text-xs">
                      {moment(query.submittedAt).format('MMM DD')}
                    </div>
                  </div>

                  <div className="mt-3">
                    <div className="font-semibold">{query.subject}</div>
                    <p className="mt-1 text-gray-600 line-clamp-2">{query.message}</p>
                  </div>

                  <div className="flex justify-end mt-3">
                    <button
                      onClick={() => handleDelete(query._id)}
                      disabled={deletingId === query._id}
                      className={`p-2 rounded-lg flex items-center gap-1 ${
                        deletingId === query._id
                          ? 'bg-gray-200 cursor-not-allowed'
                          : 'bg-red-50 hover:bg-red-100'
                      } text-red-600 transition`}
                    >
                      {deletingId === query._id ? (
                        <>
                          <FaSpinner className="animate-spin" /> Deleting...
                        </>
                      ) : (
                        <>
                          <FaTrash /> Delete
                        </>
                      )}
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </>
      )}
    </div>
  );
};

export default AllQueries;
