import React, { useState, useEffect } from 'react';
import Summaryapi from '../common';
import { useNavigate } from 'react-router-dom';

function VerifyOtp() {
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [message, setMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [cooldown, setCooldown] = useState(60); // State to manage resend OTP cooldown timer (in seconds)
  const navigate = useNavigate();

  useEffect(() => {
    // Retrieve saved email from localStorage
    const savedEmail = localStorage.getItem('resetEmail');
    if (savedEmail) setEmail(savedEmail);
    
    // Start cooldown timer
    const timer = cooldown > 0 && setInterval(() => {
      setCooldown(cooldown - 1);
    }, 1000);
     // Clear timer on component  before next effect run
    return () => clearInterval(timer);
  }, [cooldown]);
 // Allow only numeric input and limit to one digit
  const handleOtpChange = (index, value) => {
    if (/^\d*$/.test(value) && value.length <= 1) {
      const newOtp = [...otp];  // Copy OTP array
      newOtp[index] = value; // Update current index
      setOtp(newOtp);
      
      // Auto-focus next input
      if (value && index < 5) {
        document.getElementById(`otp-${index + 1}`).focus();
      }
    }
  };

  const handleVerify = async (e) => {
    e.preventDefault();
    setMessage('');
    
    const fullOtp = otp.join('');
    if (fullOtp.length !== 6) {
      return setMessage('Please enter a 6-digit OTP');
    }

    setIsLoading(true);
    
    try {
      const res = await fetch(Summaryapi.VerifyOtp.url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, otp: fullOtp }),
      });

      const data = await res.json();
      if (data.success) {
        setMessage("OTP verified successfully");
        setTimeout(() => navigate('/reset-password'), 1000); // Wait for 1 second (1000 milliseconds), then navigate to the reset password page
      } else {
        setMessage(data.message || "Invalid OTP. Please try again.");
      }
    } catch (error) {
      setMessage("Verification failed. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleResendOtp = async () => {
    setMessage('');
    setCooldown(60);// Reset countdown timer
    
    try {
      const res = await fetch(Summaryapi.ResetSendOtp.url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });

      const data = await res.json();
      if (data.success) {
        setMessage("New OTP sent to your email");
      } else {
        setMessage(data.message || "Failed to resend OTP");
      }
    } catch (error) {
      setMessage("Failed to resend OTP. Please try again.");
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <form onSubmit={handleVerify} className="bg-white p-6 rounded-lg shadow-md w-full max-w-md">
        <h2 className="text-xl font-bold mb-4 text-center">Verify OTP</h2>
        
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Email
          </label>
          <input
            type="email"
            value={email}
            readOnly
            className="w-full px-4 py-2 border border-gray-300 rounded bg-gray-100 cursor-not-allowed"
          />
        </div>
        
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Enter OTP
          </label>
          <div className="flex justify-between space-x-2">
            {otp.map((digit, index) => (
              <input
                key={index}
                id={`otp-${index}`}
                type="text"
                maxLength={1}
                value={digit}
                onChange={(e) => handleOtpChange(index, e.target.value)}
                className="w-full h-12 text-center text-xl border border-gray-300 rounded focus:ring-2 focus:ring-orange-500"
              />
            ))}
          </div>
        </div>
        
        <button
          type="submit"
          disabled={isLoading}
          className={`w-full py-2 rounded font-medium mb-4 ${
            isLoading 
              ? 'bg-gray-400 cursor-not-allowed' 
              : 'bg-orange-600 hover:bg-orange-700 text-white'
          }`}
        >
          {isLoading ? 'Verifying...' : 'Verify OTP'}
        </button>
        
        <div className="text-center">
          {cooldown > 0 ? (
            <p className="text-sm text-gray-600">
              Resend OTP in {cooldown} seconds
            </p>
          ) : (
            <button
              type="button"
              onClick={handleResendOtp}
              className="text-sm text-orange-600 hover:text-orange-800 font-medium"
            >
              Resend OTP
            </button>
          )}
        </div>
        
        {message && (
          <p className={`mt-4 text-center text-sm ${
            message.includes('success') 
              ? 'text-green-600' 
              : 'text-red-600'
          }`}>
            {message}
          </p>
        )}
      </form>
    </div>
  );
}

export default VerifyOtp;