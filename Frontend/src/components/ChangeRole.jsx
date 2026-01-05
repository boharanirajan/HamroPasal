import React, { useState } from 'react';
import ROLE from '../common/Role';
import { IoClose } from "react-icons/io5";
import Summaryapi from '../common';
import { toast } from 'react-toastify';

function ChangeRole({ name, email, role, userId, onClose }) { // Added userId prop
  const [userRole, setUserRole] = useState(role);

  const handleOnChangeSelect = (e) => {
    setUserRole(e.target.value);
  };

  const updateUserRole = async () => {
    const fetchResponse = await fetch(Summaryapi.updateUser.url, {
      method: Summaryapi.updateUser.method,
      credentials: 'include',
      headers: {
        "content-type": "application/json"
      },
      body: JSON.stringify({
        userId: userId, // Added userId to request body
        role: userRole
      })
    });

    const responseData = await fetchResponse.json();

    if (responseData.success) {
      toast.success(responseData.message);
      onClose();
    } else {
      toast.error(responseData.message);
    }
  };

  return (
    <div className='fixed top-0 bottom-0 left-0 right-0 w-full bg-slate-200 bg-opacity-35 z-20 flex items-center justify-center'>
      <div className='bg-white rounded-xl shadow p-4 w-full max-w-xs relative'>

        {/* Close Button */}
        <button
          onClick={onClose}
          className='absolute top-3 right-3 text-gray-500 hover:text-black transition'>
          <IoClose size={20} />
        </button>

        {/* Title */}
        <h1 className='text-lg font-semibold mb-3 text-center'>Change User Role</h1>

        {/* User Info */}
        <div className='mb-3 text-gray-700 space-y-1'>
          <p><span className='font-medium'>Name:</span> {name}</p>
          <p><span className='font-medium'>Email:</span> {email}</p>
        </div>

        {/* Role Selection */}
        <div className='flex items-center justify-between mb-4'>
          <p className='font-medium'>Role</p>
          <select
            value={userRole}
            onChange={handleOnChangeSelect}
            className='border border-gray-300 rounded px-3 py-1 focus:outline-none focus:ring-2 focus:ring-yellow-500'>
            {Object.values(ROLE).map((el, index) => (
              <option key={index} value={el}>{el}</option>
            ))}
          </select>
        </div>

        {/* Submit Button */}
        <button
          onClick={updateUserRole}
          className='block w-full py-1.5 rounded bg-yellow-600 text-white font-medium hover:bg-yellow-700 transition'>
          Change Role
        </button>
      </div>
    </div>
  );
}

export default ChangeRole;