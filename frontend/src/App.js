// import React from 'react';
// import { BrowserRouter as Router } from 'react-router-dom';
// import { ThemeProvider, createTheme } from '@mui/material/styles';
// import { CssBaseline } from '@mui/material';
// import { SnackbarProvider } from 'notistack';

// // Context Providers
// import { AuthProvider } from './context/AuthContext';
// import { CartProvider } from './context/CartContext';
// import { ProductProvider } from './context/ProductContext';
// import { OrderProvider } from './context/OrderContext';
// import { VendorProvider } from './context/VendorContext';
// import { AdminProvider } from './context/AdminContext';

// // Main Routes
// import AppRoutes from './routes/AppRoutes';

// // Global Styles
// import './styles/global.css';

// // Create Material-UI theme
// const theme = createTheme({
//   palette: {
//     primary: {
//       main: '#1976d2',
//       light: '#42a5f5',
//       dark: '#1565c0',
//     },
//     secondary: {
//       main: '#dc004e',
//       light: '#ff5983',
//       dark: '#9a0036',
//     },
//     background: {
//       default: '#f5f5f5',
//       paper: '#ffffff',
//     },
//   },
//   typography: {
//     fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
//     h4: {
//       fontWeight: 600,
//     },
//     h5: {
//       fontWeight: 600,
//     },
//   },
//   shape: {
//     borderRadius: 8,
//   },
//   components: {
//     MuiButton: {
//       styleOverrides: {
//         root: {
//           textTransform: 'none',
//           borderRadius: 8,
//         },
//       },
//     },
//     MuiCard: {
//       styleOverrides: {
//         root: {
//           boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
//           borderRadius: 12,
//         },
//       },
//     },
//     MuiTextField: {
//       styleOverrides: {
//         root: {
//           '& .MuiOutlinedInput-root': {
//             borderRadius: 8,
//           },
//         },
//       },
//     },
//   },
// });

// function App() {
//   return (
//     <ThemeProvider theme={theme}>
//       <CssBaseline />
//       <SnackbarProvider 
//         maxSnack={3}
//         anchorOrigin={{
//           vertical: 'top',
//           horizontal: 'right',
//         }}
//       >
//         <AuthProvider>
//           <CartProvider>
//             <ProductProvider>
//               <OrderProvider>
//                 <VendorProvider>
//                   <AdminProvider>
//                     <Router>
//                       <div className="App">
//                         <AppRoutes />
//                       </div>
//                     </Router>
//                   </AdminProvider>
//                 </VendorProvider>
//               </OrderProvider>
//             </ProductProvider>
//           </CartProvider>
//         </AuthProvider>
//       </SnackbarProvider>
//     </ThemeProvider>
//   );
// }

// export default App;











import React from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import { CssBaseline } from '@mui/material';
import { SnackbarProvider } from 'notistack';

// Context Providers
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import { ProductProvider } from './context/ProductContext';
import { OrderProvider } from './context/OrderContext';
import { VendorProvider } from './context/VendorContext';
import { AdminProvider } from './context/AdminContext';

// Main Routes
import AppRoutes from './routes/AppRoutes';

// Global Styles
import './styles/global.css';

const theme = createTheme({
  palette: {
    primary: {
      main: '#1976d2',
      light: '#42a5f5',
      dark: '#1565c0',
    },
    secondary: {
      main: '#dc004e',
      light: '#ff5983',
      dark: '#9a0036',
    },
    background: {
      default: '#f5f5f5',
      paper: '#ffffff',
    },
  },
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
    h4: { fontWeight: 600 },
    h5: { fontWeight: 600 },
  },
  shape: {
    borderRadius: 8,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: { textTransform: 'none', borderRadius: 8 },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: { boxShadow: '0 2px 8px rgba(0,0,0,0.1)', borderRadius: 12 },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            borderRadius: 8,
          },
        },
      },
    },
  },
});

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <SnackbarProvider maxSnack={3}>
        <AuthProvider>
          <CartProvider>
            <ProductProvider>
              <OrderProvider>
                <VendorProvider>
                  <AdminProvider>
                    <Router>
                      <AppRoutes />
                    </Router>
                  </AdminProvider>
                </VendorProvider>
              </OrderProvider>
            </ProductProvider>
          </CartProvider>
        </AuthProvider>
      </SnackbarProvider>
    </ThemeProvider>
  );
}

export default App;
