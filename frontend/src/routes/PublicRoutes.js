// import React from 'react';
// import { Navigate } from 'react-router-dom';
// import { useAuth } from '../context/AuthContext';

// const PublicRoute = ({ children }) => {
//   const { isAuthenticated, user } = useAuth();

//   // If user is authenticated, redirect to appropriate dashboard
//   if (isAuthenticated && user) {
//     switch (user.role) {
//       case 'customer':
//         return <Navigate to="/customer/dashboard" replace />;
//       case 'vendor':
//         return <Navigate to="/vendor/dashboard" replace />;
//       case 'admin':
//         return <Navigate to="/admin/dashboard" replace />;
//       default:
//         return <Navigate to="/" replace />;
//     }
//   }

//   return children;
// };

// export default PublicRoute;





// import React from 'react';
// import { Navigate } from 'react-router-dom';
// import { useAuth } from '../context/AuthContext';

// const PublicRoute = ({ children }) => {
//   const { isAuthenticated, user } = useAuth();

//   // If user is authenticated, redirect to appropriate dashboard
//   if (isAuthenticated && user) {
//     switch (user.role) {
//       case 'customer':
//         return <Navigate to="/customer/dashboard" replace />;
//       case 'vendor':
//         return <Navigate to="/vendor/dashboard" replace />;
//       case 'admin':
//         return <Navigate to="/admin/dashboard" replace />;
//       default:
//         return <Navigate to="/" replace />;
//     }
//   }

//   return children;
// };

// export default PublicRoute;









import React from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const PublicRoute = ({ children }) => {
  const { isAuthenticated, user } = useAuth();

  if (isAuthenticated && user) {
    switch (user.role) {
      case "customer":
        return <Navigate to="/customer/dashboard" replace />;
      case "vendor":
        return <Navigate to="/vendor/dashboard" replace />;
      case "admin":
        return <Navigate to="/admin/dashboard" replace />;
      default:
        return <Navigate to="/" replace />;
    }
  }

  return children;
};

export default PublicRoute;
