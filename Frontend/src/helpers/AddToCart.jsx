import Summaryapi from "../common";
import { toast } from 'react-toastify';

const addToCart = async (e, id) => {
  e?.stopPropagation();
  e.preventDefault();

  try {
    const response = await fetch(Summaryapi.addToCartProduct.url, {
      method: Summaryapi.addToCartProduct.method,
      credentials: 'include',
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ productId: id })
    });

    const responseData = await response.json();

    if (responseData.success) {
      toast.success(responseData.message);
    }

    if (responseData.error) {
      toast.error(responseData.message);
    }

    return responseData;
  } catch (error) {
    toast.error("Something went wrong while adding to cart.");
    return {
      message: error.message || "Error",
      success: false,
      error: true
    };
  }
};

export default addToCart;
