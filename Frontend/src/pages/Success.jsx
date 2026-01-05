import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Summaryapi from '../common';

const Success = () => {
  const [status, setStatus] = useState('verifying');
  const [order, setOrder] = useState(null);
  const location = useLocation();

  useEffect(() => {
    const verifyPayment = async () => {
       // Parse query parameters from URLs
      const params = new URLSearchParams(location.search);
      const orderId = params.get('order_id');

      if (!orderId) {
        setStatus('failed');
        return;
      }

      try {
        const response = await fetch(`${Summaryapi.verifyPayment.url}?order_id=${orderId}`, {
          credentials: 'include'
        });

        const { success, order: orderData } = await response.json();

        if (success) {
          setOrder(orderData);
          setStatus(orderData.paymentStatus === 'completed' ? 'success' : 'failed');
        } else {
          setStatus('failed');
        }
      } catch (error) {
        console.error('Verification error:', error);
        setStatus('failed');
      }
    };

    verifyPayment();
  }, [location.search]);

  if (status === 'verifying') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <div className="bg-white p-8 rounded-lg shadow-md text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
          <p className="text-gray-600">Verifying your payment...</p>
        </div>
      </div>
    );
  }

  if (status === 'failed') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
        <div className="bg-white shadow-lg rounded-xl p-6 w-full max-w-sm text-center">
          <div className="flex flex-col items-center space-y-4">
            <div className="bg-red-100 p-4 rounded-full">
              <svg className="w-10 h-10 text-red-600" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </div>
            <h2 className="text-xl font-semibold text-red-600">Payment Failed</h2>
            <p className="text-gray-600 text-sm">
              {order?.transactionId
                ? `Transaction ID: ${order.transactionId}`
                : 'Your payment failed'}
            </p>
            <div className="flex gap-3 mt-4">
             
              <Link to="/cart" className="p-2 px-3 border-2 border-red-600 rounded font-semibold text-red-600 hover:bg-red-600 hover:text-white">
                Back to Cart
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
          <div className="bg-emerald-100 p-4 rounded-full">
            <svg className="w-10 h-10 text-emerald-600" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h2 className="text-xl font-semibold text-emerald-700">Payment Successful</h2>
          <p className="text-gray-600 text-sm">Thank you for your purchase!</p>
          <div className="text-sm text-gray-600">
        
          </div>
          <div className="mt-6 w-full">
            <Link to="/order" className="block w-full p-3 bg-emerald-600 rounded font-semibold text-white hover:bg-emerald-700">
              View Order Details
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Success;
