import Summaryapi from '../common';
// fetch the product categorywiseproduct user recommendations
const FetchCategoryWiseProduct = async (category) => {
    const response = await fetch(Summaryapi.categoryWiseProduct.url, {
        method: Summaryapi.categoryWiseProduct.method,
        headers: {
            "Content-Type": "application/json"
        },
           body: JSON.stringify({
            category: category
        })
    });

    const dataResponse = await response.json();
    return dataResponse;
};

export default FetchCategoryWiseProduct;
