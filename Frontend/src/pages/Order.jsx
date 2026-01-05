import { useState, useEffect } from 'react';
import Summaryapi from '../common';
import moment from 'moment';
import DisplayNepaliCurrency from '../helpers/DisplayCurrency';
import { FaUser } from "react-icons/fa6";

const Order = () => {
  const [data, setData] = useState([]);

  const fetchOrderDetails = async () => {
    try {
      const response = await fetch(Summaryapi.getOrderlist.url, {
        method: Summaryapi.getOrderlist.method,
        credentials: 'include',
      });

      const result = await response.json();
      console.log("order-list", result);

      if (result.success) {
        setData(result.data);
      }
    } catch (error) {
      console.error("Error fetching order list:", error);
    }
  };

  useEffect(() => {
    fetchOrderDetails();
  }, []);

  return (
    <div className="p-4 ">
      <h2 className="text-2xl font-bold mb-6 text-gray-800"> Your Orders</h2>

      {data.length === 0 ? (
        <p className="text-gray-500">No orders available.</p>
      ) : (
        <div className=" space-y-6 h-[calc(100vh-190px)] overflow-y-scroll">
          {data.map((item, index) => (
            <div
              key={item._id || index}
              className="border rounded-lg shadow-md p-4 bg-white"
            >
              {/* Order Date */}
              <div className="mb-4 text-sm text-gray-500">
                <strong> Date:</strong> {moment(item.createdAt).format('LL')}
              </div>

              {/* 3-Column Layout */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Left: Product Info */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-gray-700"> Product(s)</h3>
                  {item?.cartItems.map((product, idx) => (
                    <div
                      key={product.productId + idx}
                      className="flex gap-3 items-center border p-2 rounded-md"
                    >
                      <img
                        src={product.productImage[0]}
                        alt={product.productName}
                        className="w-20 h-20 object-contain bg-gray-100 rounded"
                      />
                      <div>
                        <div className="text-base font-medium uppercase line-clamp-1 text-gray-800">
                          {product.productName}
                        </div>
                        <div className="text-sm text-gray-600 mt-1">
                          <p className="text-red-600 font-medium">
                            {DisplayNepaliCurrency(product.price)}
                          </p>
                          <p>Qty: {product.quantity}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Middle: Payment Details */}
                <div className="space-y-2">
                  <h3 className="text-lg font-semibold text-gray-700"> Payment Info</h3>
                  <div className="text-sm text-gray-600">
                    <p>
                      Method:{' '}
                      <span className="capitalize font-medium">
                        {item.paymentMethod}
                      </span>
                    </p>
                    <p>
                      Status:{' '}
                      <span
                        className={`font-medium ${
                          item.paymentStatus === 'completed'
                            ? 'text-green-600'
                            : 'text-yellow-600'
                        }`}
                      >
                        {item.paymentStatus}
                      </span>
                    </p>
                    <p>
                      Total:{' '}
                      <span className="text-blue-600 font-semibold">
                        {DisplayNepaliCurrency(item.totalAmount)}
                      </span>
                    </p>
                    
                  </div>
                </div>

                {/* Right: User Info */}
                <div className="space-y-2">
                 <h3 className="text-lg font-semibold text-gray-700 flex items-center gap-2">
                  <FaUser /> User Info
                </h3>
                  <div className="text-sm text-gray-600">
                    <p>Username: {item.user?.name}</p>
                    <p>Email: {item.user?.email}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Order;
