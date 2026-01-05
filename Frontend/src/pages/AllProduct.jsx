import React, { useEffect, useState } from 'react'
import UploadProducts from '../components/UploadProducts'
import Summaryapi from '../common';
import AdminProductCard from '../components/AdminProductCard';

const AllProduct = () => {

  const [OpenUplaodProducts,setUploadProducts]=useState(false);

  const [allProduct,setAllProduct]=useState([]);

  const fetchAllProduct= async()=>{
    const response=await fetch(Summaryapi.allProduct.url)
    const dataResponse=await response.json()

    setAllProduct(dataResponse?.data|| [])
  }

  useEffect(()=>{
fetchAllProduct()
  },[])
  return (
   <div>
     <div className='bg-white mt-3 py-2 px-4 flex justify-between items-center'>
      <h2 className='font-bold text-lg  '>All Products</h2>
      <button 
      onClick={()=>setUploadProducts(true)}
      className=' border-2 py-2 px-3 border-yellow-600 hover:bg-yellow-600
       hover:text-white transition-all rounded-full'>Upload Product</button>
    </div>

    {/* { all products} */}
     <div className='flex items-center flex-wrap gap-5 py-5 h-[calc(100vh-190px)] overflow-y-scroll'>
       {
        allProduct.map((product,index)=>{
          return(
            <AdminProductCard
             data={product} 
             key={index+"allProduct"}
             fetchData={fetchAllProduct}
             />
            
          )
        })
       }
</div>

    {/* Upload products components */}

    {
      OpenUplaodProducts&& (
       <UploadProducts onClose={()=>setUploadProducts(false)} fetchData={fetchAllProduct}/>
      )
    }
    

   </div>
  )
}

export default AllProduct
