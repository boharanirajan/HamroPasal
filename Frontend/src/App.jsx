import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
 import { ToastContainer, toast } from 'react-toastify';
import { useEffect } from 'react';
import Summaryapi from './common';
import Context from './ContextAPI';
import { useDispatch } from 'react-redux';
import { setUserDetails } from './Store/userSlice';

function App() {
        
  // Redux dispatch for updating global state
  const dispatch=  useDispatch();

  const [cartProductCount, setCartProductCount]=useState(0);

 const fetchUserDatails = async () => {
  const dataResponse = await fetch(Summaryapi.current_user.url, {
    method: Summaryapi.current_user.method,
    credentials: "include",
  });
  const dataApi = await dataResponse.json();  
  if (dataApi.success) {
    dispatch(setUserDetails(dataApi.data));      // If API returns success, update Redux store
  }
  //  console.log("data-user", dataApi); // log parsed data, not the response object
}

//  const fetchUserDatails = async () => {
//   const dataResponse = await fetch(Summaryapi.getcurrent_user.url, {
//     method: Summaryapi.getcurrent_user.method,
//     credentials: "include"
//   });
//   const dataApi = await dataResponse.json();  
//   if (dataApi.success) {
//     dispatch(setUserDetails(dataApi.data));
//   }
//    console.log("data-user", dataApi); // log parsed data, not the response object
// }
    
        
   const fetchUserAddToCart=async()=>{
     const dataResponse = await fetch(Summaryapi.addToCartProductCount.url, {
    method: Summaryapi.addToCartProductCount.method,
    credentials: "include",
  });
  const dataApi = await dataResponse.json();  
  

  setCartProductCount(dataApi?.data?.count)
   }

       useEffect(()=>{
     /** User details */
      fetchUserDatails();
       /** User details cart product */
      fetchUserAddToCart();

       },[])
  return (
    <>
    <Context.Provider value={{
      fetchUserDatails, // user details fetch 
      cartProductCount,  // user add to cart product count
      fetchUserAddToCart
    }}>
     <ToastContainer position="top-right"className="custom-toast-position" />
    <Header/>
    <main className='min-h-[calc(100vh-120px)] pt-21'>
      <Outlet/>
    </main>
     <Footer/>
     </Context.Provider>
    </>
  )
}

export default App;
