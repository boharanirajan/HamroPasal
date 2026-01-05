import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Summaryapi from '../common';

const Cancel = () => {
  const [status, setStatus] = useState('verifying');
  const [order, setOrder] = useState(null);
  const location = useLocation();

  useEffect(() => {
    const verifyPayment = async () => {
       // Parse query parameters from URL
      const params = new URLSearchParams(location.search);
      const orderId = params.get('order_id');

      if (!orderId) {
        setStatus('cancelled');
        return;
      }

      try {
        const response = await fetch(`${Summaryapi.verifyPayment.url}?order_id=${orderId}`, {
          credentials: 'include'
        });

        const { success, order: orderData } = await response.json();

        if (success) {
          setOrder(orderData);
          setStatus(orderData.paymentStatus === 'completed' ? 'completed' : 'cancelled');
        } else {
          setStatus('cancelled');
        }
      } catch (error) {
        console.error('Verification error:', error);
        setStatus('cancelled');
      }
    };

    verifyPayment();
  }, [location.search]);

  if (status === 'verifying') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <div className="bg-white p-8 rounded-lg shadow-md text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
          <p className="text-gray-600">Verifying payment status...</p>
        </div>
      </div>
    );
  }

  if (status === 'completed') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-green-50 p-4">
        <div className="bg-white shadow-lg rounded-xl p-6 w-full max-w-sm text-center">
          <div className="flex flex-col items-center space-y-4">
            <div className="bg-emerald-100 p-4 rounded-full">
              <svg className="w-10 h-10 text-emerald-600" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h2 className="text-xl font-semibold text-emerald-700">Payment  Completed</h2>
            <p className="text-gray-600 text-sm">No worries! Your payment was  processed.</p>
            <div className="text-sm text-gray-600">
              <p><strong>Order ID:</strong> {order?._id}</p>
              <p><strong>Transaction ID:</strong> {order?.transactionId}</p>
            </div>
            <div className="mt-6 w-full">
              <Link to="/order" className="block w-full p-3 bg-emerald-600 rounded font-semibold text-white hover:bg-emerald-700">
                View Order
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <div className="bg-white shadow-lg rounded-xl p-6 w-full max-w-sm text-center">
        <div className="flex flex-col items-center space-y-4">
          <div className="bg-yellow-100 p-4 rounded-full">
            <svg className="w-10 h-10 text-yellow-600" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75M3 17.25h18" />
            </svg>
          </div>
          <h2 className="text-xl font-semibold text-yellow-600">Payment Cancelled</h2>
          <p className="text-gray-600 text-sm">You cancelled the payment or it failed to complete.</p>
          {order?.transactionId && (
            <p className="text-sm text-gray-600">
              <strong>Transaction ID:</strong> {order.transactionId}
            </p>
          )}
          <div className="mt-6 w-full">
            <Link to="/cart" className="block w-full p-3 bg-yellow-600 rounded font-semibold text-white hover:bg-yellow-700">
              Back to Cart
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cancel;
