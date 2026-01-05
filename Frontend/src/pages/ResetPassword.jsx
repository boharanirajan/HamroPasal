import React, { useState, useEffect } from 'react';
import Summaryapi from '../common';
import { useNavigate } from 'react-router-dom';

function ResetPassword() {
  const [email, setEmail] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [message, setMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [passwordScore, setPasswordScore] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    const savedEmail = localStorage.getItem('resetEmail');
    if (savedEmail) setEmail(savedEmail);
  }, []);
  // Determine password strength bar color
  const calculatePasswordStrength = (password) => {
    let score = 0;
    if (password.length >= 8) score += 1;
    if (/[A-Z]/.test(password)) score += 1;
    if (/[a-z]/.test(password)) score += 1;
    if (/[0-9]/.test(password)) score += 1;
    if (/[^A-Za-z0-9]/.test(password)) score += 1;
    return score;
  };
 
  const handlePasswordChange = (value) => {
    setNewPassword(value);
    setPasswordScore(calculatePasswordStrength(value));
  };

  const handleReset = async (e) => {
    e.preventDefault();
    setMessage('');

    if (newPassword !== confirmPassword) {
      return setMessage("Passwords do not match");
    }

    if (passwordScore < 3) {
      return setMessage("Password is too weak. Please include uppercase, lowercase, numbers, and symbols.");
    }

    setIsLoading(true);

    try {
      const res = await fetch(Summaryapi.Reset_password.url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, newPassword }),
      });

      const data = await res.json();
      setMessage(data.message);

      if (data.success) {
        localStorage.removeItem('resetEmail');
        setTimeout(() => navigate('/login'), 2000);
      }
    } catch (error) {
      setMessage("Password reset failed. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };
   // Determine password strength bar color
  const getPasswordStrengthColor = () => {
    if (passwordScore === 0) return 'bg-gray-200';
    if (passwordScore === 1) return 'bg-red-500';
    if (passwordScore === 2) return 'bg-orange-500';
    if (passwordScore === 3) return 'bg-yellow-500';
    if (passwordScore === 4) return 'bg-green-500';
    return 'bg-green-700';
  };

  
 // Determine password strength text
  const getPasswordStrengthText = () => {
    const texts = [
      'Very Weak',
      'Weak',
      'Moderate',
      'Strong',
      'Very Strong'
    ];
    return texts[passwordScore - 1] || '';
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <form onSubmit={handleReset} className="bg-white p-6 rounded-lg shadow-md w-full max-w-md">
        <h2 className="text-xl font-bold mb-4 text-center">Reset Password</h2>
        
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
        
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            New Password
          </label>
          <input
            type="password"
            placeholder="Create a strong password"
            value={newPassword}
            onChange={(e) => handlePasswordChange(e.target.value)}
            required
            className="w-full px-4 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-orange-500"
          />
          {newPassword && (
            <div className="mt-2">
              <div className="flex h-2 bg-gray-200 rounded overflow-hidden">
                <div 
                  className={`h-full w-${passwordScore}/5 transition-all duration-300 ${getPasswordStrengthColor()}`}
                  style={{ width: `${passwordScore * 20}%` }}
                ></div>
              </div>
              <p className="text-xs mt-1 text-gray-600">
                Strength: {getPasswordStrengthText()}
              </p>
            </div>
          )}
        </div>
        
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Confirm Password
          </label>
          <input
            type="password"
            placeholder="Re-enter your password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
            className="w-full px-4 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-orange-500"
          />
        </div>
        
        <button
          type="submit"
          disabled={isLoading}
          className={`w-full py-2 rounded font-medium ${
            isLoading 
              ? 'bg-gray-400 cursor-not-allowed' 
              : 'bg-orange-600 hover:bg-orange-700 text-white'
          }`}
        >
          {isLoading ? 'Resetting Password...' : 'Reset Password'}
        </button>
        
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

export default ResetPassword;