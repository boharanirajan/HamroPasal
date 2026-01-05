import React, { useState } from 'react';
import { TiEdit } from "react-icons/ti";
import { AiFillDelete } from "react-icons/ai";
import AdminEditProduct from './AdminEditProduct';
import DisplayNepaliCurrency from '../helpers/DisplayCurrency';
import Summaryapi from '../common';

const AdminProductCard = ({ data, fetchData }) => {
  const [editProduct, setEditProduct] = useState(false);

  const handleDelete = async () => {
    if (!window.confirm("Are you sure you want to delete this product?")) return;

    try {
      const response = await fetch(`${Summaryapi.deleteProduct.url}/${data._id}`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
        },
      });

      const resData = await response.json();

      if (response.ok) {
        alert(resData.message || "Product deleted successfully");
        fetchData(); // Refresh product list
      } else {
        alert(resData.message || "Failed to delete product");
      }
    } catch (error) {
      console.error("Error deleting product:", error);
      alert("Something went wrong while deleting the product");
    }
  };

  return (
    <div className='bg-white p-4 rounded shadow-md'>
      <div className='w-40'>
        <div className='w-32 h-32 flex justify-center items-center'>
          <img
            className='mx-auto object-fill h-full'
            src={data.productImage[0]}
            alt={data.productName}
            width={120}
            height={120}
          />
        </div>
        <h1 className='text-ellipsis line-clamp-2 mt-2 text-sm font-medium'>{data.productName}</h1>

        <p className='font-semibold mt-1'>
          {DisplayNepaliCurrency(data.sellingPrice)}
        </p>

        <div className='flex gap-2 mt-3'>
          <button
            onClick={() => setEditProduct(true)}
            className='p-2 bg-green-100 hover:bg-green-600 text-green-800 hover:text-white rounded-full'
            title="Edit Product"
          >
            <TiEdit size={18} />
          </button>

          <button
            onClick={handleDelete}
            className='p-2 bg-red-100 hover:bg-red-600 text-red-800 hover:text-white rounded-full'
            title="Delete Product"
          >
            <AiFillDelete size={18} />
          </button>
        </div>

        {editProduct && (
          <AdminEditProduct
            productData={data}
            onClose={() => setEditProduct(false)}
            fetchData={fetchData}
          />
        )}
      </div>
    </div>
  );
};

export default AdminProductCard;
