// import React from 'react';
// import { Routes, Route, Navigate } from 'react-router-dom';
// import { useAuth } from '../context/AuthContext';

// // Layout components
// import Navbar from '../components/layout/Navbar';
// import Footer from '../components/layout/Footer';
// import Loader from '../components/common/Loader';

// // Public pages
// import Home from '../features/public/Home';
// import Login from '../features/auth/Login';
// import Register from '../features/auth/Register';

// // Customer pages
// import CustomerDashboard from '../features/customer/CustomerDashboard';
// import VendorBrowse from '../features/customer/VendorBrowse';
// import ProductListing from '../features/customer/ProductListing';
// import ShoppingCart from '../features/customer/ShoppingCart';
// import Checkout from '../features/customer/Checkout';
// import OrdersList from '../features/customer/OrdersList';
// import OrderDetails from '../features/customer/OrderDetails';
// import CustomerProfile from '../features/customer/CustomerProfile';

// // Vendor pages
// import VendorDashboard from '../features/vendor/VendorDashboard';
// import ProductManagement from '../features/vendor/ProductManagement';
// import AddProduct from '../features/vendor/AddProduct';
// import EditProduct from '../features/vendor/EditProduct';
// import VendorOrders from '../features/vendor/VendorOrders';
// import VendorProfile from '../features/vendor/VendorProfile';

// // Admin pages
// import AdminDashboard from '../features/admin/AdminDashboard';
// import UserManagement from '../features/admin/UserManagement';
// import VendorApproval from '../features/vendor/VendorApproval';
// import AdminOrders from '../features/admin/AdminOrders';
// import Reports from '../features/admin/Reports';

// // Shared pages
// import NotFound from '../features/shared/NotFound';
// import Unauthorized from '../features/shared/Unauthorized';

// // Route protection components
// import PrivateRoute from './PrivateRoutes';
// import PublicRoute from './PublicRoutes';

// const AppRoutes = () => {
//   const { isLoading } = useAuth();

//   if (isLoading) {
//     return <Loader />;
//   }

//   return (
//     <>
//       <Navbar />
//       <main style={{ minHeight: 'calc(100vh - 160px)', paddingTop: '80px' }}>
//         <Routes>
//           {/* Public Routes */}
//           <Route path="/" element={<Home />} />
//           <Route 
//             path="/login" 
//             element={
//               <PublicRoute>
//                 <Login />
//               </PublicRoute>
//             } 
//           />
//           <Route 
//             path="/register" 
//             element={
//               <PublicRoute>
//                 <Register />
//               </PublicRoute>
//             } 
//           />

//           {/* Customer Routes */}
//           <Route
//             path="/customer/dashboard"
//             element={
//               <PrivateRoute roles={['customer']}>
//                 <CustomerDashboard />
//               </PrivateRoute>
//             }
//           />
//           <Route
//             path="/customer/vendors"
//             element={
//               <PrivateRoute roles={['customer']}>
//                 <VendorBrowse />
//               </PrivateRoute>
//             }
//           />
//           <Route
//             path="/customer/vendors/:vendorId/products"
//             element={
//               <PrivateRoute roles={['customer']}>
//                 <ProductListing />
//               </PrivateRoute>
//             }
//           />
//           <Route
//             path="/customer/cart"
//             element={
//               <PrivateRoute roles={['customer']}>
//                 <ShoppingCart />
//               </PrivateRoute>
//             }
//           />
//           <Route
//             path="/customer/checkout"
//             element={
//               <PrivateRoute roles={['customer']}>
//                 <Checkout />
//               </PrivateRoute>
//             }
//           />
//           <Route
//             path="/customer/orders"
//             element={
//               <PrivateRoute roles={['customer']}>
//                 <OrdersList />
//               </PrivateRoute>
//             }
//           />
//           <Route
//             path="/customer/orders/:orderId"
//             element={
//               <PrivateRoute roles={['customer']}>
//                 <OrderDetails />
//               </PrivateRoute>
//             }
//           />
//           <Route
//             path="/customer/profile"
//             element={
//               <PrivateRoute roles={['customer']}>
//                 <CustomerProfile />
//               </PrivateRoute>
//             }
//           />

//           {/* Vendor Routes */}
//           <Route
//             path="/vendor/dashboard"
//             element={
//               <PrivateRoute roles={['vendor']}>
//                 <VendorDashboard />
//               </PrivateRoute>
//             }
//           />
//           <Route
//             path="/vendor/products"
//             element={
//               <PrivateRoute roles={['vendor']}>
//                 <ProductManagement />
//               </PrivateRoute>
//             }
//           />
//           <Route
//             path="/vendor/products/add"
//             element={
//               <PrivateRoute roles={['vendor']}>
//                 <AddProduct />
//               </PrivateRoute>
//             }
//           />
//           <Route
//             path="/vendor/products/edit/:productId"
//             element={
//               <PrivateRoute roles={['vendor']}>
//                 <EditProduct />
//               </PrivateRoute>
//             }
//           />
//           <Route
//             path="/vendor/orders"
//             element={
//               <PrivateRoute roles={['vendor']}>
//                 <VendorOrders />
//               </PrivateRoute>
//             }
//           />
//           <Route
//             path="/vendor/profile"
//             element={
//               <PrivateRoute roles={['vendor']}>
//                 <VendorProfile />
//               </PrivateRoute>
//             }
//           />

//           {/* Admin Routes */}
//           <Route
//             path="/admin/dashboard"
//             element={
//               <PrivateRoute roles={['admin']}>
//                 <AdminDashboard />
//               </PrivateRoute>
//             }
//           />
//           <Route
//             path="/admin/users"
//             element={
//               <PrivateRoute roles={['admin']}>
//                 <UserManagement />
//               </PrivateRoute>
//             }
//           />
//           <Route
//             path="/admin/vendors/approval"
//             element={
//               <PrivateRoute roles={['admin']}>
//                 <VendorApproval />
//               </PrivateRoute>
//             }
//           />
//           <Route
//             path="/admin/orders"
//             element={
//               <PrivateRoute roles={['admin']}>
//                 <AdminOrders />
//               </PrivateRoute>
//             }
//           />
//           <Route
//             path="/admin/reports"
//             element={
//               <PrivateRoute roles={['admin']}>
//                 <Reports />
//               </PrivateRoute>
//             }
//           />

//           {/* Role-based redirects */}
//           <Route
//             path="/dashboard"
//             element={
//               <PrivateRoute>
//                 <RoleBasedRedirect />
//               </PrivateRoute>
//             }
//           />

//           {/* Error pages */}
//           <Route path="/unauthorized" element={<Unauthorized />} />
//           <Route path="*" element={<NotFound />} />
//         </Routes>
//       </main>
//       <Footer />
//     </>
//   );
// };

// // Component to redirect based on user role
// const RoleBasedRedirect = () => {
//   const { user } = useAuth();

//   if (!user) return <Navigate to="/login" />;

//   switch (user.role) {
//     case 'customer':
//       return <Navigate to="/customer/dashboard" />;
//     case 'vendor':
//       return <Navigate to="/vendor/dashboard" />;
//     case 'admin':
//       return <Navigate to="/admin/dashboard" />;
//     default:
//       return <Navigate to="/" />;
//   }
// };

// export default AppRoutes;
























import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { Box } from "@mui/material";
import { useAuth } from "../context/AuthContext";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import Loader from "../components/common/Loader";

// Public Pages
import Home from "../features/public/Home";
import Login from "../features/auth/Login";
import Register from "../features/auth/Register";

// Customer Pages
import CustomerDashboard from "../features/customer/CustomerDashboard";
import VendorBrowse from "../features/customer/VendorBrowse";
import ProductListing from "../features/customer/ProductListing";
import ShoppingCart from "../features/customer/ShoppingCart";
import Checkout from "../features/customer/Checkout";
import OrdersList from "../features/customer/OrdersList";
import OrderDetails from "../features/customer/OrderDetails";
import CustomerProfile from "../features/customer/CustomerProfile";

// Vendor Pages
import VendorDashboard from "../features/vendor/VendorDashboard";
import ProductManagement from "../features/vendor/ProductManagement";
import AddProduct from "../features/vendor/AddProduct";
import EditProduct from "../features/vendor/EditProduct";
import VendorOrders from "../features/vendor/VendorOrders";
import VendorProfile from "../features/vendor/VendorProfile";

// Admin Pages
import AdminDashboard from "../features/admin/AdminDashboard";
import UserManagement from "../features/admin/UserManagement";
import VendorApproval from "../features/vendor/VendorApproval";
import AdminOrders from "../features/admin/AdminOrders";
import Reports from "../features/admin/Reports";

// Shared Pages
import NotFound from "../features/shared/NotFound";
import Unauthorized from "../features/shared/Unauthorized";

// Route Protection
import PrivateRoute from "./PrivateRoutes";
import PublicRoute from "./PublicRoutes";

const AppRoutes = () => {
  const { isLoading } = useAuth();

  if (isLoading) {
    return <Loader />;
  }

  return (
    <>
      <Navbar />
      <Box
        component="main"
        sx={{
          paddingTop: { xs: 9, sm: 10 },
          minHeight: "calc(100vh - 160px)",
          flex: 1,
        }}
      >
        <Routes>
        {/* Public routes */}
        <Route
          path="/"
          element={
            <PublicRoute>
              <Home />
            </PublicRoute>
          }
        />
        <Route
          path="/login"
          element={
            <PublicRoute>
              <Login />
            </PublicRoute>
          }
        />
        <Route
          path="/register"
          element={
            <PublicRoute>
              <Register />
            </PublicRoute>
          }
        />

        {/* Customer routes */}
        <Route
          path="/customer/dashboard"
          element={
            <PrivateRoute roles={["customer"]}>
              <CustomerDashboard />
            </PrivateRoute>
          }
        />
        <Route
          path="/vendors"
          element={
            <PrivateRoute roles={["customer"]}>
              <VendorBrowse />
            </PrivateRoute>
          }
        />
        <Route
          path="/vendors/:vendorId/products"
          element={
            <PrivateRoute roles={["customer"]}>
              <ProductListing />
            </PrivateRoute>
          }
        />
        <Route
          path="/cart"
          element={
            <PrivateRoute roles={["customer"]}>
              <ShoppingCart />
            </PrivateRoute>
          }
        />
        <Route
          path="/checkout"
          element={
            <PrivateRoute roles={["customer"]}>
              <Checkout />
            </PrivateRoute>
          }
        />
        <Route
          path="/customer/orders"
          element={
            <PrivateRoute roles={["customer"]}>
              <OrdersList />
            </PrivateRoute>
          }
        />
        <Route
          path="/customer/orders/:orderId"
          element={
            <PrivateRoute roles={["customer"]}>
              <OrderDetails />
            </PrivateRoute>
          }
        />
        <Route
          path="/customer/profile"
          element={
            <PrivateRoute roles={["customer"]}>
              <CustomerProfile />
            </PrivateRoute>
          }
        />

        {/* Vendor routes */}
        <Route
          path="/vendor/dashboard"
          element={
            <PrivateRoute roles={["vendor"]}>
              <VendorDashboard />
            </PrivateRoute>
          }
        />
        <Route
          path="/vendor/products"
          element={
            <PrivateRoute roles={["vendor"]}>
              <ProductManagement />
            </PrivateRoute>
          }
        />
        <Route
          path="/vendor/products/add"
          element={
            <PrivateRoute roles={["vendor"]}>
              <AddProduct />
            </PrivateRoute>
          }
        />
        <Route
          path="/vendor/products/edit/:productId"
          element={
            <PrivateRoute roles={["vendor"]}>
              <EditProduct />
            </PrivateRoute>
          }
        />
        <Route
          path="/vendor/orders"
          element={
            <PrivateRoute roles={["vendor"]}>
              <VendorOrders />
            </PrivateRoute>
          }
        />
        <Route
          path="/vendor/profile"
          element={
            <PrivateRoute roles={["vendor"]}>
              <VendorProfile />
            </PrivateRoute>
          }
        />

        {/* Admin routes */}
        <Route
          path="/admin/dashboard"
          element={
            <PrivateRoute roles={["admin"]}>
              <AdminDashboard />
            </PrivateRoute>
          }
        />
        <Route
          path="/admin/users"
          element={
            <PrivateRoute roles={["admin"]}>
              <UserManagement />
            </PrivateRoute>
          }
        />
        <Route
          path="/admin/vendors/pending"
          element={
            <PrivateRoute roles={["admin"]}>
              <VendorApproval />
            </PrivateRoute>
          }
        />
        <Route
          path="/admin/orders"
          element={
            <PrivateRoute roles={["admin"]}>
              <AdminOrders />
            </PrivateRoute>
          }
        />
        <Route
          path="/admin/reports"
          element={
            <PrivateRoute roles={["admin"]}>
              <Reports />
            </PrivateRoute>
          }
        />

        {/* Shared routes */}
        <Route path="/unauthorized" element={<Unauthorized />} />
        <Route path="*" element={<NotFound />} />
        </Routes>
      </Box>
      <Footer />
    </>
  );
};

export default AppRoutes;
