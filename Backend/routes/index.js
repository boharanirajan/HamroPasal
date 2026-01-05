
const express =require('express');

const router=express.Router()

const registerUser=require("../Controller/User/userSignUP");
const userSignInController = require('../Controller/User/userSignin');
const UserDetailsController = require('../Controller/User/UserDetails');
const authToken = require('../Middleware/AurthToken');
const UserLogOut = require('../Controller/User/UserLogOut');
const AllUsers = require('../Controller/User/AllUsers');
const updateUser = require('../Controller/User/UpdateUser');
const DeleteOneGeneralUser = require('../Controller/User/DeleteGeneralUser');
const UploadProductController = require('../Controller/Product/UploadProduct');
const GetProduController = require('../Controller/Product/GetProduct');
const DeleteProduct = require('../Controller/Product/DeleteProduct');
const UpdateProductController = require('../Controller/Product/UpdateProduct');
const getCategoryProduct = require('../Controller/Product/GetCategoryProductOne');
const getCategoryWiseProduct = require('../Controller/Product/GetCategoryWiseProduct');
const getProductDetails = require('../Controller/Product/GetProductDetails');



const countAddToCartProduct = require('../Controller/User/CountAddToCartProduct');
const AddToCartViewProduct = require('../Controller/User/AddToCartViewProduct');
const UpdateAddToCart = require('../Controller/User/UpdateAddToCart');
const AddToCartController = require('../Controller/User/AddToCartController');
const DeleteAddToCartProduct = require('../Controller/User/DeleteAddToCartProduct');
const SearchProduct = require('../Controller/Product/SearchProduct');
const filterProductController = require('../Controller/Product/FilterProduct');

const getSimilarProducts = require('../Controller/Product/getSimilarProducts');
router.post("/signup",registerUser);
router.post("/signin",userSignInController);
router.get("/user-details",authToken,UserDetailsController);
router.get("/userLogOut", UserLogOut);

const sendResetOtp = require('../Controller/User/SendRestOtp');
const verifyOtp = require('../Controller/User/verifyOtp');
const otpLimiter = require('../Middleware/otpLimiter');
const ResetPassword = require('../Controller/User/ResetUserPassword');




router.post('/send-reset-otp', otpLimiter, sendResetOtp);
router.post('/verify-otp', verifyOtp);

router.post('/reset-password',ResetPassword)


// Admin panel
router.get("/all-user",authToken,AllUsers);

// user update
router.post("/update-user",authToken,updateUser);

// Delete general user 
router.delete("/delete-user/:id",authToken, DeleteOneGeneralUser);

// upload product 
router.post("/upload-product",authToken,UploadProductController);

// get product all
router.get("/get-product",GetProduController);

// delete product 
router.delete('/delete-product/:id', DeleteProduct);

// update product
router.post("/update-product",authToken,UpdateProductController);

// // fetch the product categoryproduct list
router.get("/get-categoryproduct",getCategoryProduct); 
// fetch the product categorywiseproduct user recommendations 
router.post("/category-product",getCategoryWiseProduct); 

// get product details
router.post("/product-details",getProductDetails);

// New route for similar products
router.post('/similar-products', getSimilarProducts);

// product user add to cart
router.post("/addToCart", authToken,AddToCartController);
router.get("/countAddToCartProduct",authToken,countAddToCartProduct)
router.get("/view-card-product",authToken,AddToCartViewProduct)

router.post("/update-cart-product",authToken,UpdateAddToCart);

router.post("/delete-cart-product",authToken,DeleteAddToCartProduct);

//  search product     
router.get("/search",SearchProduct);

// filter product
router.post("/filter-product",filterProductController);

// payment and order 

const paymentRoutes = require('./paymentRoutes');
const OrderController = require('../Controller/Order/getOrderProudctdetail');
const allOrderController = require('../Controller/Order/allOrderContoller');
const updateUserProfile = require('../Controller/User/updateUserProfile');
const QueryController = require('../Controller/User/UserQuery');
const getUserQueries = require('../Controller/User/GetUserQueries');
const DeleteQueries = require('../Controller/User/DeleteQueries');
const deleteOrder = require('../Controller/User/DeleteOrder');
const { addReview, getProductReviews } = require('../Controller/Product/reviewController');
const { getAllReviews, deleteReview } = require('../Controller/User/getAllReviews');






router.use('/payment', paymentRoutes);

// Order list fontend
router.get("/order-list",authToken,OrderController);

// all order list backed
router.get("/all-order",authToken,allOrderController)

// Update Profile pic 
router.post("/update-profile", authToken,updateUserProfile);

// query submit from user
router.post("/query-submit",QueryController)

//  get all queries 
router.get("/get-queries", authToken, getUserQueries);

// Delete queries
router.delete('/queries/:id',authToken, DeleteQueries);


// admin delete order 
router.delete("/delete-orderlist/:id", authToken, deleteOrder);


// add reviews 
router.post("/review", authToken, addReview); 
// get reviews  by user 
router.get("/getreviews/:productId", getProductReviews);


// GET all reviews by admin
router.get("/reviews", getAllReviews);

// DELETE a review by ID
router.delete("/reviews/:id", deleteReview);
























// const registerUsers = require('../Controller/User/RegisterController');
// const userLoginInController = require('../Controller/User/UserLogin');
// const sendVerifyOtp = require('../Controller/User/SendVerifyOpt');

// const VerifyEmail = require('../Controller/User/VerifyEmail');

// const sendResetOtp = require('../Controller/User/SendRestOtp');
// const ResetPassword = require('../Controller/User/ResetUserPassword');
// const GetuserData = require('../Controller/User/userController');
// const LogOut = require('../Controller/User/LogOut');
// const UsersAuth=require('../Middleware/UserAuth')
// const isAuthenticated=require('../Middleware/UserAuth')


// // test user register 
// router.post("/register",registerUsers)

// router.post("/login",userLoginInController);
// router.post("/log-out",LogOut)

// // OTP vefication 
// router.post("/send-verify-otp" ,UsersAuth,sendVerifyOtp);

// // verify account Email
// router.post('/verify-account',VerifyEmail);

// // check user authentication 
// router.post('/is-auth',UsersAuth, isAuthenticated);

// // reset password OTP 
// router.post('/send-reset-otp',sendResetOtp);

// // reset password or user create new password
// router.post('/reset-password',ResetPassword);


// // get user details 
// router.get('/user-data',GetuserData);

   



module.exports=router;