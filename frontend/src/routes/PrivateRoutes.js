// import React from 'react';
// import { Navigate, useLocation } from 'react-router-dom';
// import { useAuth } from '../context/AuthContext';
// import Loader from '../components/common/Loader';

// const PrivateRoute = ({ children, roles = [] }) => {
//   const { isAuthenticated, user, isLoading } = useAuth();
//   const location = useLocation();

//   // Show loading spinner while checking authentication
//   if (isLoading) {
//     return <Loader />;
//   }

//   // Redirect to login if not authenticated
//   if (!isAuthenticated || !user) {
//     return <Navigate to="/login" state={{ from: location }} replace />;
//   }

//   // Check if user has required role
//   if (roles.length > 0 && !roles.includes(user.role)) {
//     return <Navigate to="/unauthorized" replace />;
//   }

//   // Check if vendor is approved
//   if (user.role === 'vendor' && !user.isApproved) {
//     return (
//       <div style={{ 
//         display: 'flex', 
//         justifyContent: 'center', 
//         alignItems: 'center', 
//         height: '50vh',
//         flexDirection: 'column',
//         textAlign: 'center',
//         padding: '20px'
//       }}>
//         <h2>Account Pending Approval</h2>
//         <p>Your vendor account is currently pending admin approval.</p>
//         <p>Please wait for approval to access vendor features.</p>
//       </div>
//     );
//   }

//   // Check if user account is active
//   if (!user.isActive) {
//     return (
//       <div style={{ 
//         display: 'flex', 
//         justifyContent: 'center', 
//         alignItems: 'center', 
//         height: '50vh',
//         flexDirection: 'column',
//         textAlign: 'center',
//         padding: '20px'
//       }}>
//         <h2>Account Deactivated</h2>
//         <p>Your account has been deactivated.</p>
//         <p>Please contact support for assistance.</p>
//       </div>
//     );
//   }

//   return children;
// };

// export default PrivateRoute;













import React from "react";
import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Loader from "../components/common/Loader";

const PrivateRoute = ({ children, roles = [] }) => {
  const { isAuthenticated, user, isLoading } = useAuth();
  const location = useLocation();

  if (isLoading) {
    return <Loader />;
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (roles.length > 0 && !roles.includes(user.role)) {
    return <Navigate to="/unauthorized" replace />;
  }

  // Additional checks (e.g., vendor approval status)
  if (user.role === "vendor" && !user.isApproved) {
    return (
      <div style={{ padding: "20px", textAlign: "center" }}>
        <h2>Your vendor account is pending approval.</h2>
        <p>Please wait for the admin to approve your account.</p>
      </div>
    );
  }

  if (!user.isActive) {
    return (
      <div style={{ padding: "20px", textAlign: "center" }}>
        <h2>Your account is deactivated.</h2>
        <p>Please contact support for assistance.</p>
      </div>
    );
  }

  return children;
};

export default PrivateRoute;
