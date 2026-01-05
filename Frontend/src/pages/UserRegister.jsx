import React, { useState } from 'react';
import { FaRegEye, FaRegEyeSlash } from "react-icons/fa6";
import loginicon from '../assests/signin.gif';
import { data, Link, useNavigate } from 'react-router-dom';
import ImageToBase64 from '../helpers/ImageTobase64';
import Summaryapi from '../common/index';
import { toast } from 'react-toastify';

const UserRegister = () => {
  // States for password visibility toggles
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // State for form data
  const [data, setData] = useState({
    email: "",
    password: "",
    name: "",
    address: "",
    confirmPassword : "",
    profilePic: "",
  });

  const navigate=useNavigate()
  // Handle text input changes
  const handleOnChange = (e) => {
    const { name, value } = e.target;
    setData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Handle image upload and convert to Base64
  const handleUploadPic = async (e) => {
    const file = e.target.files[0];
    if (file) {
      const imagePic = await ImageToBase64(file);
      setData((prev) => ({
        ...prev,
        profilePic: imagePic,
      }));
    }
  };

// Handle form submit
const handleSubmit = async (e) => {
  e.preventDefault();

  if (data.password === data.confirmPassword) {
    try {
      const dataresponse = await fetch(Summaryapi.userRegister.url, {
        method: Summaryapi.userRegister.method,
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
      });

      const result = await dataresponse.json();
      if(result.success){
        toast.success(result.message);
        navigate("/login");
      }
      else
      {
        toast.error(result.message)
      }
    
    } catch (error) {
      console.error("Error submitting form:", error);
    }
  } else {
    console.log("Please check password and confirm password");
  }
};


  return (
    <section id='signup'>
      <div className='mx-auto container p-4'>
        {/* Signup form container */}
        <div className='bg-white p-5 w-full max-w-sm mx-auto'>

          {/* Profile picture and upload button */}
          <div className='w-20 h-20 mx-auto relative overflow-hidden rounded-full'>
            <img src={data.profilePic || loginicon} alt="profile" />
            <form>
              <label>
                <div className='text-xs bg-opacity-80 pb-4 pt-2 cursor-pointer 
                  bg-slate-200 py-4 text-center absolute bottom-0 w-full'>
                  Upload photo
                </div>
                <input type="file" className='hidden' onChange={handleUploadPic} />
              </label>
            </form>
          </div>

          {/* Form fields */}
          <form className='pt-6 flex flex-col gap-2' onSubmit={handleSubmit}>
            {/* Name */}
            <div className='grid'>
              <label htmlFor="name">Name</label>
            </div>
            <div className='bg-stone-100 p-2'>
              <input
                type="text"
                placeholder='Enter your name'
                name='name'
                value={data.name}
                onChange={handleOnChange}
                required
                className='w-full h-full outline-none bg-transparent'
              />
            </div>

            {/* Email */}
            <div className='grid'>
              <label htmlFor="email">Email</label>
            </div>
            <div className='bg-stone-100 p-2'>
              <input
                type="email"
                placeholder='Enter email'
                name='email'
                value={data.email}
                onChange={handleOnChange}
                required
                className='w-full h-full outline-none bg-transparent'
              />
            </div>

            {/* Address */}
            <div className='grid'>
              <label htmlFor="address">Address</label>
            </div>
            <div className='bg-stone-100 p-2'>
              <input
                type="text"
                placeholder='Enter address'
                name='address'
                value={data.address}
                onChange={handleOnChange}
                required
                className='w-full h-full outline-none bg-transparent'
              />
            </div>

            {/* Password */}
            <div className='grid'>
              <label htmlFor="password">Password</label>
            </div>
            <div className='bg-stone-100 p-2 flex items-center'>
              <input
                type={showPassword ? "text" : "password"}
                placeholder='Enter password'
                name='password'
                value={data.password}
                onChange={handleOnChange}
                required
                className='w-full h-full outline-none bg-transparent'
              />
              <div className='cursor-pointer text-xl ml-2' onClick={() => setShowPassword(prev => !prev)}>
                {showPassword ? <FaRegEyeSlash /> : <FaRegEye />}
              </div>
            </div>

            {/* Confirm Password */}
            <div className='grid'>
              <label htmlFor="confirmPassword">Confirm Password</label>
            </div>
            <div className='bg-stone-100 p-2 flex items-center'>
              <input
                type={showConfirmPassword ? "text" : "password"}
                placeholder='Re-enter your password'
                name='confirmPassword'
                value={data.confirmPassword}
                onChange={handleOnChange}
                required
                className='w-full h-full outline-none bg-transparent'
              />
              <div className='cursor-pointer text-xl ml-2' onClick={() => setShowConfirmPassword(prev => !prev)}>
                {showConfirmPassword ? <FaRegEyeSlash /> : <FaRegEye />}
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className='bg-yellow-600 hover:bg-yellow-700 text-white px-6 py-2 w-full max-w-[150px] 
              rounded-full hover:scale-110 transition-all mx-auto block mt-4'
            >
              Sign up
            </button>
          </form>

          {/* Redirect to Login */}
          <p className='my-5'>
            Already have an account?{" "}
            <Link
              to='/login'
              className='text-yellow-600 hover:text-yellow-700 hover:underline'
            >
              Login
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
};

export default UserRegister;
