import React, { useContext, useEffect, useState } from "react";
import Summaryapi from "../common";
import Context from "../ContextAPI";
import DisplayNepaliCurrency from "../helpers/DisplayCurrency";
import { MdDelete } from "react-icons/md";

const Cart = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [updatingId, setUpdatingId] = useState(null);
  
  const context = useContext(Context);
  // Use fixed number for loading placeholders
  const loadingCart = new Array(4).fill(null);

  const fetchData = async () => {
    setLoading(true);
    try {
      const response = await fetch(Summaryapi.addToCartProductView.url, {
        method: Summaryapi.addToCartProductView.method,
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
      });
      
      const responseData = await response.json();
      if (responseData.success) {
        setData(responseData.data);
        
        // Calculate total quantity
        const totalQty = responseData.data.reduce(
          (acc, item) => acc + item.quantity, 
          0
        );
        
        // Only update context if setCartProductCount exists
        if (context.setCartProductCount && typeof context.setCartProductCount === 'function') {
          context.setCartProductCount(totalQty);
        }
      }
    } catch (error) {
      console.error("Error fetching cart data:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const updateQuantity = async (id, newQty) => {
    setUpdatingId(id);
    try {
      const response = await fetch(Summaryapi.updateCartProduct.url, {
        method: Summaryapi.updateCartProduct.method,
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          _id: id,
          quantity: newQty,
        }),
      });

      const responseData = await response.json();
      if (responseData.success) {
        fetchData();
      }
    } catch (error) {
      console.error("Error updating quantity:", error);
    } finally {
      setUpdatingId(null);
    }
  };

  const deleteItem = async (id) => {
    setUpdatingId(id);
    try {
      const response = await fetch(Summaryapi.deleteCartProduct.url, {
        method: Summaryapi.deleteCartProduct.method,
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          _id: id,
        }),
      });

      const responseData = await response.json();
      if (responseData.success) {
        fetchData();
      }
    } catch (error) {
      console.error("Error deleting item:", error);
    } finally {
      setUpdatingId(null);
    }
  };

  const increaseQty = (id, qty) => {
    updateQuantity(id, qty + 1);
  };

  const decreaseQty = (id, qty) => {
    if (qty > 1) {
      updateQuantity(id, qty - 1);
    }
  };
// Calculate the total quantity of all items in the data array
  const totalQuantity = data.reduce(
    (previousValue, currentValue) => previousValue + currentValue.quantity,
    0
  );
  // Calculate the total price of all items
  const totalPrice = data.reduce(
    (total, item) => {
      const qty = Number(item.quantity) || 0;
      const price = Number(item?.productId?.sellingPrice) || 0;
      return total + qty * price;
    },
    0
  );

  const handlePayment = async () => {
    try {
      const res = await fetch(Summaryapi.payment.url, {
        method: Summaryapi.payment.method,
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ cartItems: data })
      });
      
      const json = await res.json();
      
      if (json.success && json.paymentUrl) {
        window.location.href = json.paymentUrl;
      } else {
        alert(json.message || 'Payment initiation failed');
      }
    } catch (err) {
      console.error(err);
      alert('Payment error');
    }
  };

  return (
    <div className="container mx-auto mt-2">
      <div className="text-center text-lg py-2 my-3">
        {!loading && data.length === 0 && (
          <p className="bg-white py-5">No items in cart.</p>
        )}
      </div>

      <div className="flex flex-col lg:flex-row gap-10 justify-between p-4">
        {/* Cart Products */}
        <div className="w-full max-w-3xl">
          {loading
            ? loadingCart.map((_, i) => (
                <div
                  key={i}
                  className="w-full h-32 bg-slate-200 my-2 animate-pulse rounded"
                ></div>
              ))
            : data.map((product) => (
                <div
                  key={product._id}
                  className="w-full grid grid-cols-[128px_1fr] bg-white h-32 my-2 border border-slate-300 rounded overflow-hidden"
                >
                  <div className="w-32 h-32 bg-slate-200">
                    <img
                      className="w-full h-full object-scale-down mix-blend-multiply"
                      src={product?.productId?.productImage[0]}
                      alt={product?.productId?.productName}
                    />
                  </div>

                  <div className="px-4 py-2 flex-1 relative">
                    <div
                      onClick={() => deleteItem(product._id)}
                      className="absolute right-0 text-red-600 rounded-full hover:bg-red-600 hover:text-white p-2 cursor-pointer"
                    >
                      <MdDelete />
                    </div>
                    <h3 className="text-lg lg:text-xl text-ellipsis line-clamp-1">
                      {product?.productId?.productName}
                    </h3>
                    <p className="capitalize text-slate-500">
                      {product?.productId?.category}
                    </p>
                    <div className="flex items-center justify-between">
                      <p className="text-red-600 font-medium text-lg">
                        {DisplayNepaliCurrency(product.productId.sellingPrice)}
                      </p>
                      <p className="text-slate-600 font-semibold text-lg">
                        {DisplayNepaliCurrency(
                          product.productId.sellingPrice * product?.quantity
                        )}
                      </p>
                    </div>
                    <div className="flex items-center gap-3 mt-2">
                      <button
                        onClick={() => decreaseQty(product._id, product.quantity)}
                        disabled={updatingId === product._id || product.quantity <= 1}
                        className={`border w-6 h-6 flex justify-center items-center rounded 
                                   ${product.quantity <= 1 
                                     ? 'border-gray-300 text-gray-400 cursor-not-allowed' 
                                     : 'border-red-600 text-red-600 hover:bg-red-600 hover:text-white'}`}
                      >
                        -
                      </button>
                      <span>{product.quantity}</span>
                      <button
                        onClick={() => increaseQty(product._id, product.quantity)}
                        disabled={updatingId === product._id}
                        className="border border-red-600 text-red-600 w-6 h-6 flex justify-center items-center rounded hover:bg-red-600 hover:text-white disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>
              ))}
        </div>

        {data[0] && (
          <div className="mt-5 lg:mt-0 w-full max-w-sm">
            {loading ? (
              <div className="h-36 bg-slate-200 border border-slate-300 animate-pulse rounded"></div>
            ) : (
              <div className="h-40 bg-white shadow p-4 rounded">
                <h2 className="text-lg text-white bg-orange-600 px-4 font-semibold py-1">
                  Cart Summary
                </h2>
                <div className="flex items-center justify-between gap-3 px-4 font-medium text-lg text-slate-600">
                  <p>Total Items: </p>
                  <p>{totalQuantity}</p>
                </div>
                <div className="flex items-center justify-between gap-3 px-4 font-medium text-lg text-slate-600">
                  <p>Total Price: </p>
                  <p>{DisplayNepaliCurrency(totalPrice)}</p>
                </div>
                <button 
                  onClick={handlePayment}
                  className="bg-blue-600 p-1 rounded text-white w-full mt-3"
                >
                  Proceed to Payment
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;