import React, { useState } from 'react'
import { IoMdCloseCircle } from "react-icons/io";
import productCategory from '../helpers/ProductCategory';
import { FiUpload } from "react-icons/fi";
import UploadImage from '../helpers/UploadImage';
import DisplayImage from './DisplayImage';
import { MdDelete } from "react-icons/md";
import Summaryapi from '../common';
import {toast} from 'react-toastify';

const AdminEditProduct = ({
    onClose,
    productData,
    fetchData
}) => {
     // State to hold product form data
    const [data, setData] = useState({
        ...productData,
        productName:productData?.productName,
        brandName: productData?.brandName,
        category: productData?.category,
        productImage:productData?.productImage || [],
        description: productData?.description,
        price: productData?.price,
        sellingPrice: productData?.sellingPrice
    });

    // State to handle full-screen image view
    const [openedFullScreenImage, setOpenedFullScreenImage] = useState(false)
    const [fullScreenImage, setFullScreenImage] = useState("")

    // Handle form input changes
    const handleOnChange = (e) => {
        const { name, value } = e.target; // Destructuring correctly
        setData((prev) => {
            return {
                ...prev,
                [name]: value
            };
        });
    }

    // Handle image upload to cloud storage
    const handleUploadProduct = async (e) => {
        const file = e.target.files[0]; // Get selected file
        try {
            const uploadImageCloudinary = await UploadImage(file); // Upload to cloud

            // Update product image array
            setData((prev) => {
                return {
                    ...prev,
                    productImage: [...prev.productImage, uploadImageCloudinary.url]
                };
            });

        } catch (error) {
            console.error('Upload failed:', error);
        }
    };

    // Handle delete image from product image array
    const handleDeleteProductImage = async (index) => {
        console.log("image index", index);

        const newProductImage = [...data.productImage];
        newProductImage.splice(index, 1); // Remove selected image

        setData((prev) => {
            return {
                ...prev,
                productImage: [...newProductImage]
            };
        });
    };

   // Handle form submission upldate product 
const handleSubmit = async (e) => {
    e.preventDefault();

    const response = await fetch(Summaryapi.updateProduct.url, {
        method :Summaryapi.updateProduct.method,
        credentials: 'include',
       
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
    });

    const responseData = await response.json();

    if (responseData.success) {
        toast.success(responseData?.message);
        onClose();
        fetchData();
    }

    if (responseData.error) { 
        toast.error(responseData?.message);
    }
};

  return (
   <div className='fixed w-full bg-[rgba(100,116,139,0.35)] top-0 left-0 right-0 bottom-0 flex justify-center items-center'>
            <div className='bg-white p-4 rounded w-full max-w-2xl max-h-[80%] overflow-auto'>
                {/* Header */}
                <div className='flex justify-between items-center'>
                    <h2 className=' font-bold text-lg'>
                        Edit Products
                    </h2>
                    <div onClick={onClose}
                        className='w-fit ml-auto text-2xl hover:text-bg-yellow-600 cursor-pointer'>
                        <IoMdCloseCircle />
                    </div>
                </div>

                {/* Product Upload Form */}
                <form action="" className=' grid p-4 gap-3 pb-5' onSubmit={handleSubmit}>
                    {/* Product Name */}
                    <label htmlFor="productName">Product Name:</label>
                    <input
                        type="text"
                        id='productName'
                        placeholder='Enter product name'
                        value={data.productName}
                        name='productName'
                        onChange={handleOnChange}
                        className='p-2 bg-slate-100  rounded '
                        required
                    />

                    {/* Brand Name */}
                    <label htmlFor="brandName" className='mt-3'>Brand Name:</label>
                    <input
                        type="text"
                        id='brandName'
                        placeholder='Enter brand name'
                        value={data.brandName}
                        name='brandName'
                        onChange={handleOnChange}
                        className='p-2 bg-slate-100  rounded '
                        required
                    />

                    {/* Category Selection */}
                    <label htmlFor="category" className='mt-3'>Category</label>
                    <select
                  
                        name='category'
                        onChange={handleOnChange}
                        className='p-2 bg-slate-100  rounded '
                        value={data.category}
                          required >
                        <option value={""}>select category</option>

                        {/* Dynamically render product categories */}
                        {
                            productCategory.map((element, index) => {
                                return (
                                    <option key={element.value + index} value={element.value}>
                                        {element.label}
                                    </option>
                                );
                            })
                        }
                    </select>

                    {/* Product Image Upload */}
                    <label htmlFor="productImage" className='mt-3'>Product Image:</label>
                    <label htmlFor="uploadImageInput">
                        <div className='p-2 bg-slate-100 rounded h-40 w-full flex justify-center items-center cursor-pointer '>
                            <div className='text-slate-500 flex justify-center items-center flex-col gap-2'>
                                <span className='text-3xl'> <FiUpload /></span>
                                <p className='text-sm '>Upload Product Image</p>
                                {/* Hidden file input */}
                                <input
                                    type="file"
                                    className=' hidden'
                                    id='uploadImageInput'
                                    onChange={handleUploadProduct}
                                />
                            </div>
                        </div>
                    </label>

                    {/* Display uploaded images */}
                    <div>
                        {
                            data?.productImage?.length > 0 ? (
                                <div className="flex items-center gap-3">
                                    {data.productImage.map((element, index) => (
                                        <div className='relative group' key={index}>
                                            <img
                                                src={element}
                                                alt={element}
                                                width={80}
                                                height={80}
                                                onClick={() => {
                                                    setFullScreenImage(element)
                                                    setOpenedFullScreenImage(true)
                                                }}
                                                className="bg-slate-100 border m-2 cursor-pointer "
                                            />
                                            {/* Delete icon on image hover */}
                                            <div
                                                onClick={() => handleDeleteProductImage(index)}
                                                className='absolute bottom-0 right-0 p-1 text-white bg-red-600 rounded-full hidden 
                                                group-hover:block cursor-pointer'>
                                                <MdDelete />
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <p className="text-red-600 text-xs">*No image uploaded</p>
                            )
                        }
                    </div>

                    {/* Price Input */}
                    <label htmlFor="price" className='mt-3'>Price</label>
                    <input
                        type="number"
                        id='price'
                        placeholder='Enter price'
                        value={data.price}
                        name='price'
                        onChange={handleOnChange}
                        className='p-2 bg-slate-100  rounded '
                        required
                    />

                    {/* Selling Price Input */}
                    <label htmlFor="sellingPrice" className='mt-3'>Selling Price</label>
                    <input
                        type="number"
                        id='sellingPrice'
                        placeholder='Enter selling price'
                        value={data.sellingPrice}
                        name='sellingPrice'
                        onChange={handleOnChange}
                        className='p-2 bg-slate-100  rounded '
                        required
                    />

                    {/* Description Textarea */}
                    <label htmlFor="description" className='mt-3'>Description</label>
                    <textarea
                        placeholder='Enter the product description'
                        name='description'
                        className='h-28 bg-slate-100 rounded resize-none p-1'
                        id="description" rows={3}
                        value={data.description}
                        onChange={handleOnChange}
                        >
                    </textarea>

                    {/* Submit Button */}
                    <button className='px-3 py-1 bg-red-600 text-white mb-10 hover:bg-red-700'>
                      Update Product
                    </button>
                </form>
            </div>

            {/* Full-screen image view */}
            {
                openedFullScreenImage && (
                    <DisplayImage
                        imgUrl={fullScreenImage}
                        onClose={() => setOpenedFullScreenImage(false)}
                    />
                )
            }
        </div>
  )
}

export default AdminEditProduct
