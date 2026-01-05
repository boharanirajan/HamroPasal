import { useState, useEffect } from "react";
import Summaryapi from "../common";
import moment from "moment";
import DisplayNepaliCurrency from "../helpers/DisplayCurrency";
import { FaUser, FaTrash } from "react-icons/fa";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const AllOrder = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchOrderDetails = async () => {
    setLoading(true);
    try {
      const response = await fetch(Summaryapi.allOrder.url, {
        method: Summaryapi.allOrder.method,
        credentials: "include",
      });

      const result = await response.json();
      if (result.success) {
        setData(result.message);
      } else {
        toast.error(result.message || "Failed to fetch orders");
      }
    } catch (error) {
      toast.error("Error fetching order list");
      console.error("Error fetching order list:", error);
    } finally {
      setLoading(false);
    }
  };

  const deleteOrder = async (orderId) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this order?"
    );
    if (!confirmDelete) return;

    try {
      const response = await fetch(`${Summaryapi.deleteOrderList.url}${orderId}`, {
        method: Summaryapi.deleteOrderList.method,
        credentials: "include",
      });

      const result = await response.json();

      if (result.success) {
        toast.success("Order deleted successfully");
        setData((prev) => prev.filter((order) => order._id !== orderId));
      } else {
        toast.error(result.message || "Failed to delete order.");
      }
    } catch (error) {
      toast.error("Error deleting order");
      console.error("Error deleting order:", error);
    }
  };

  useEffect(() => {
    fetchOrderDetails();
  }, []);

  return (
    <div className="p-4">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">All Orders</h2>

      {loading ? (
        <p className="text-gray-500">Loading orders...</p>
      ) : data.length === 0 ? (
        <p className="text-gray-500">No orders available.</p>
      ) : (
        <div className="space-y-6 h-[calc(100vh-190px)] overflow-y-scroll pr-2">
          {data.map((item, index) => (
            <div
              key={item._id || index}
              className="border rounded-lg shadow-md p-4 bg-white relative"
            >
              {/* Delete Icon */}
              <button
                onClick={() => deleteOrder(item._id)}
                className="absolute top-3 right-3 text-red-600 hover:text-red-800"
                title="Delete Order"
              >
                <FaTrash />
              </button>

              {/* Order Date */}
              <div className="mb-4 text-sm text-gray-500">
                <strong>Date:</strong> {moment(item.createdAt).format("LL")}
              </div>

              {/* 3-Column Layout */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Product Info */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-gray-700">
                    Product(s)
                  </h3>
                  {item.cartItems.map((product, idx) => (
                    <div
                      key={product.productId?._id || idx}
                      className="flex gap-3 items-center border p-2 rounded-md"
                    >
                      <img
                        src={product.productImage?.[0] || "/no-image.png"}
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

                {/* Payment Info */}
                <div className="space-y-2">
                  <h3 className="text-lg font-semibold text-gray-700">
                    Payment Info
                  </h3>
                  <div className="text-sm text-gray-600">
                    <p>
                      Method:{" "}
                      <span className="capitalize font-medium">
                        {item.paymentMethod}
                      </span>
                    </p>
                    <p>
                      Status:{" "}
                      <span
                        className={`font-medium ${
                          item.paymentStatus === "completed"
                            ? "text-green-600"
                            : item.paymentStatus === "failed"
                            ? "text-red-600"
                            : "text-yellow-600"
                        }`}
                      >
                        {item.paymentStatus}
                      </span>
                    </p>
                    <p>
                      Total:{" "}
                      <span className="text-blue-600 font-semibold">
                        {DisplayNepaliCurrency(item.totalAmount)}
                      </span>
                    </p>
                  </div>
                </div>

                {/* User Info */}
                <div className="space-y-2">
                  <h3 className="text-lg font-semibold text-gray-700 flex items-center gap-2">
                    <FaUser />
                    User Info
                  </h3>
                  <div className="text-sm text-gray-600">
                    <p>Username: {item.user?.name || "N/A"}</p>
                    <p>Email: {item.user?.email || "N/A"}</p>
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

export default AllOrder;
