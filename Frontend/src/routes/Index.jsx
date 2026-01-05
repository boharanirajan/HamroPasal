import { createBrowserRouter } from 'react-router-dom';
import App from '../App';
import Home from '../pages/Home';
import Login from '../pages/Login';
import ForgotPassword from '../pages/ForgotPassword';
import Signup from '../pages/Signup';
import AdminPanel from '../pages/AdminPanel';
import AllUser from '../pages/AllUser';
import AllProduct from '../pages/AllProduct';
import CategoryProduct from '../pages/CategoryProduct';
import ProductDetails from '../pages/ProductDetails';
import Cart from '../pages/Cart';
import SearchProduct from '../pages/SearchProduct';
import Success from '../pages/Success';
import Cancel from '../pages/Cancel';
import Order from '../pages/Order';
import AllOrder from '../pages/AllOrder';
import Profile from '../pages/Profile';
import Products from '../pages/Products';
import ContactUs from '../pages/ContactUs';
import AboutUs from '../pages/AboutUS';
import UserRegister from '../pages/UserRegister';
import UserLogin from '../pages/UserLogin';
import ResetPassword from '../pages/ResetPassword';
import VerifyOtp from '../pages/VerifyOtp';
import AllQueries from '../pages/AllQueries';
import AllReviews from '../pages/AllReviews';


const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      {
        path: '',
        element: <Home />
      },
       {
        path: 'login',
        element: <Login/>
      },
     
      {
        path: 'forgot-password',
        element: <ForgotPassword/>
      },
      {
        path: 'verify-otp', 
        element: <VerifyOtp/>
      },
      {
        path: 'reset-password',
        element:<ResetPassword/>
      },
      {
        path: 'sign-up',
        element: <Signup/>
      },
     

      {
       path:"product-category",
       element: <CategoryProduct/>
      },
      {
        path: "product/:id",
        element :<ProductDetails/>
      },
      {
        path: "cart",
        element: <Cart/>
      },
      {
       path: "success",
        element: <Success/>  
      },
     {
      path:"cancel",
      element: <Cancel/>
     },
     {
      path:"order",
      element: <Order/>
     },
     {
       path:'profile',
       element: <Profile/>
     },
      {
       path:"search",
       element:<SearchProduct/>
      },
      {
         path:"products",
         element:<Products/>
      },
      {
         path:"contact",
         element:<ContactUs/>
      },
       {
         path:"about",
         element:<AboutUs/>
      },
       {
        path: 'admin-panel',
        element: <AdminPanel/>,
        children :[{
          path :'all-user',
          element :<AllUser/>
        },
        {
          path: 'all-products',
          element: <AllProduct/>
        },
        {
          path:'all-order',
          element: <AllOrder/>

        },
        {
          path :'all-queries',
          element: <AllQueries/>
        },
        {
          path: 'all-reviews',
          element: <AllReviews/>
        }
      ],

      },
      
    ]
  }
]);

export default router;
