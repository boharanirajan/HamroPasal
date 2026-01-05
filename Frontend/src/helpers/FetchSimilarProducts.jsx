import Summaryapi from '../common';

// Fetch similar products based on content
const FetchSimilarProducts = async (productId, userId) => {
  try {
    // Ensure both productId and userId are passed
    if (!productId || !userId) {
      throw new Error("Product ID and User ID are required");
    }

    const response = await fetch(Summaryapi.similarProducts.url, {
      method: Summaryapi.similarProducts.method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ productId, userId }) // send both
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const dataResponse = await response.json();

    if (dataResponse.success) {
      return dataResponse;
    } else {
      throw new Error(dataResponse.message || 'Failed to fetch similar products');
    }
  } catch (error) {
    console.error('Error fetching similar products:', error);
    return { data: [], success: false, message: error.message };
  }
};

export default FetchSimilarProducts;
