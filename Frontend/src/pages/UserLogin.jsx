import React, { useState,useContext  } from 'react';
import loginicon from '../assests/signin.gif';
import { FaRegEye, FaRegEyeSlash } from "react-icons/fa6";
import { Link, useNavigate } from 'react-router-dom';
import Summaryapi from '../common';
import { toast } from 'react-toastify';
import Context from '../ContextAPI';

const UserLogin = () => {
  // State for toggling password visibility
  const [showPassword, setShowPassword] = useState(false);

  // State for form input values
  const [data, setData] = useState({
    email: "",
    password: ""
  });

  // redirect to home
  const navigate= useNavigate();
  const{fetchUserDatails,fetchUserAddToCart}  = useContext(Context);
 

  // Handle input field changes
  const handleOnChange = (e) => {
    const { name, value } = e.target;
    setData((prev) => ({
      ...prev,
      [name]: value
    }));
  };




const handleSubmit = async (e) => {
  e.preventDefault();
  try {
    const dataresponse = await fetch(Summaryapi.login.url, {
      method: Summaryapi.login.method,
      credentials: "include",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(data)
    });

    const dataApi = await dataresponse.json();

    if (dataApi.success) {
      toast.success(dataApi.message);
      navigate('/');
      fetchUserDatails();
      fetchUserAddToCart();
    } else if (dataApi.error) {
      toast.error(dataApi.message);
    }
  } catch (error) {
    toast.error("All fields are required. Please try again.");
  }

  //console.log("data login", data);
};


  return (
    <section id='login'>
      <div className='mx-auto container p-4'>

        {/* Login form container */}
        <div className='bg-white p-5 w-full max-w-sm mx-auto'>

          {/* Icon displayed at the top */}
          <div className='w-20 h-20 mx-auto'>
            <img src={loginicon} alt="login icon" />
          </div>

          {/* Form begins */}
          <form className='pt-6 flex flex-col gap-2' onSubmit={handleSubmit}>

            {/* Email input field */}
            <div className='grid'>
              <label htmlFor="email">Email</label>
            </div>
            <div className='bg-stone-100 p-2'>
              <input
                type="email"
                placeholder='Enter email'
                name='email'
                onChange={handleOnChange}
                value={data.email}
                className='w-full h-full outline-none bg-transparent'
              />
            </div>

            {/* Password input with toggle visibility */}
            <div>
              <label htmlFor="password">Password</label>
            </div>
            <div className='bg-stone-100 p-2 flex'>
              <input
                type={showPassword ? "text" : "password"}
                placeholder='Enter password'
                name='password'
                onChange={handleOnChange}
                value={data.password}
                className='w-full h-full outline-none bg-transparent'
              />

              {/* Password visibility toggle button */}
              <div
                className='cursor-pointer text-xl'
                onClick={() => setShowPassword(prev => !prev)}
              >
                {showPassword ? <FaRegEyeSlash /> : <FaRegEye />}
              </div>
            </div>

            {/* Link to reset password */}
            <Link
              to={"/forgot-password"}
              className='block w-fit ml-auto hover:underline hover:text-red-600'
            >
              Forgot password?
            </Link>

            {/* Submit login button */}
            <button
            className='bg-yellow-600 hover:bg-yellow-700 text-white px-6 py-2 w-full max-w-[150px] 
            rounded-full hover:scale-110 transition-all mx-auto block mt-4'
          >
            Login
          </button>
          </form>

          {/* Redirect to sign-up page */}
          <p className='my-5'>
            Don't have an account?{" "}
            <Link
              to={'/sign-up'}
              className='text-yellow-600 hover:text-yellow-700 hover:underline'
            >
              Sign up
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
};

export default UserLogin
