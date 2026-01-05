const backendDomain = "http://localhost:8000";

const Summaryapi = {
    signup: {
        url: `${backendDomain}/api/signup`,
        method: "post"
    },
   
    signin: {
        url: `${backendDomain}/api/signin`,
        method: "post",
    },
    current_user: {
        url: `${backendDomain}/api/user-details`,
        method: "get"
    },
    
    logOut_user:{
        url:  `${backendDomain}/api/userLogOut`,
        method: "get"
    },
    ResetSendOtp:{
        url: `${backendDomain}/api/send-reset-otp`,
        method: "post"
    },

     Reset_password: {
        url:`${backendDomain}/api/reset-password`,
        method: "post"
    },
    VerifyOtp: {
    url: `${backendDomain}/api/verify-otp`,
    method: "post"
  },
    allUser:{
        url: `${backendDomain}/api/all-user`,
        method: "get"
    },
    updateUser:{
        url: `${backendDomain}/api/update-user`,
        method: "post"
    },
    
    deleteUser: 
    {
     url: `${backendDomain}/api/delete-user`,
     method: "DELETE"
    },

    uploadProduct:{
        url: `${backendDomain}/api/upload-product`,
        method: "post"
    },
    allProduct:{
        url: `${backendDomain}/api/get-product`,
        method: "get"
    },
    updateProduct:{
        url: `${backendDomain}/api/update-product`,
        method: "post"
    },
    deleteProduct:{
        url:`${backendDomain}/api/delete-product`,
        method: "delete"
    },
        // fetch the product categoryproduct list
    categoryProduct: {
        url: `${backendDomain}/api/get-categoryproduct`,
        method: "get"
    },
    // fetch the product categorywiseproduct user recommendations(select)
    categoryWiseProduct:{
        url: `${backendDomain}/api/category-product`,
        method: "post"
    },
    productDetails:{
        url: `${backendDomain}/api/product-details`,
        method: "post"
    },
    // Add new endpoint algorithm
    similarProducts: {
        url: `${backendDomain}/api/similar-products`,
        method: "POST"
    },
    
    addToCartProduct:{
        url: `${backendDomain}/api/addToCart`,
        method: "post"
    },
    addToCartProductCount:{
        url: `${backendDomain}/api/countAddToCartProduct`,
        method:"get"
    },
    addToCartProductView:{
        url:`${backendDomain}/api/view-card-product`,
         method:"get"
    },
    updateCartProduct:{
        url: `${backendDomain}/api/update-cart-product`,
        method: "post"
    },
    deleteCartProduct:
    {
        url: `${backendDomain}/api/delete-cart-product`,
        method: "post"
    },
    searchProduct:{
        url: `${backendDomain}/api/search`,
        method: "get"
    },
    filterProduct:{
        url:`${backendDomain}/api/filter-product`,
        method: "post"
    },
     payment: {
        url: `${backendDomain}/api/payment/checkout`,    
        method: 'POST'
    },
    verifyPayment: { 
        url: `${backendDomain}/api/payment/verify-payment`,
        method: 'GET'
    },
    getOrderlist:{
        url: `${backendDomain}/api/order-list`,
        method: 'GET'
    },
    allOrder:{
        url: `${backendDomain}/api/all-order`,
        method:'GET'
    },
    updateProfile:
    {
      url:`${backendDomain}/api/update-profile`,
      method: "post"
    },
    UserQueries:{
        url: `${backendDomain}/api/query-submit`,
        method: "post"
    },
    getUserQueries:
    {
     url: `${backendDomain}/api/get-queries`,
     method: "get"
    },
    deleteQuery:
    {
      url: `${backendDomain}/api/queries/`,
      method: "delete"
    },
    deleteOrderList:
    {
        url: `${backendDomain}/api/delete-orderlist/`,
        method: "delete"
    },
    addratings:{
    url: `${backendDomain}/api/review`,
        method: "post"
    },
    getreviews:{    // user
         url: `${backendDomain}/api/getreviews/`,
        method: "get"
    },
    getAllReviews:{   // admin
        url:`${backendDomain}/api/reviews`,
        method: 'get'
    }
    ,
    deleteReview:{
        url: `${backendDomain}/api/reviews/`,
        method: 'delete'
    }
 
};

export default Summaryapi;
