// import React from 'react';
// import {
//   Container,
//   Typography,
//   Button,
//   Box,
//   Grid,
//   Card,
//   CardContent,
//   CardActions,
//   Paper
// } from '@mui/material';
// import {
//   Store,
//   ShoppingCart,
//   LocalShipping,
//   Security,
//   Speed,
//   Support
// } from '@mui/icons-material';
// import { useNavigate } from 'react-router-dom';
// import { useAuth } from '../../context/AuthContext';

// const Home = () => {
//   const navigate = useNavigate();
//   const { isAuthenticated, user } = useAuth();

//   const features = [
//     {
//       icon: <Store fontSize="large" />,
//       title: 'Multi-Vendor Platform',
//       description: 'Browse products from multiple verified vendors in one place'
//     },
//     {
//       icon: <LocalShipping fontSize="large" />,
//       title: 'Pickup-Based Delivery',
//       description: 'Schedule convenient pickup times that work for you'
//     },
//     {
//       icon: <Security fontSize="large" />,
//       title: 'Document Verification',
//       description: 'Upload required documents for pharmacy and restricted items'
//     },
//     {
//       icon: <Speed fontSize="large" />,
//       title: 'Real-Time Tracking',
//       description: 'Track your order status from preparation to pickup'
//     },
//     {
//       icon: <ShoppingCart fontSize="large" />,
//       title: 'Easy Ordering',
//       description: 'Simple and intuitive ordering process'
//     },
//     {
//       icon: <Support fontSize="large" />,
//       title: '24/7 Support',
//       description: 'Get help whenever you need it'
//     }
//   ];

//   const handleGetStarted = () => {
//     if (isAuthenticated) {
//       switch (user?.role) {
//         case 'customer':
//           navigate('/customer/dashboard');
//           break;
//         case 'vendor':
//           navigate('/vendor/dashboard');
//           break;
//         case 'admin':
//           navigate('/admin/dashboard');
//           break;
//         default:
//           navigate('/dashboard');
//       }
//     } else {
//       navigate('/register');
//     }
//   };

//   return (
//     <Box>
//       {/* Hero Section */}
//       <Box
//         sx={{
//           background: 'linear-gradient(135deg, #1976d2 0%, #42a5f5 100%)',
//           color: 'white',
//           py: 12,
//           textAlign: 'center'
//         }}
//       >
//         <Container maxWidth="lg">
//           <Typography variant="h2" component="h1" gutterBottom fontWeight="bold">
//             Welcome to VendorSync
//           </Typography>
//           <Typography variant="h5" sx={{ mb: 4, opacity: 0.9 }}>
//             Your one-stop platform for multi-vendor pickup-based shopping
//           </Typography>
//           <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
//             <Button
//               variant="contained"
//               size="large"
//               sx={{
//                 backgroundColor: 'white',
//                 color: 'primary.main',
//                 '&:hover': {
//                   backgroundColor: 'grey.100'
//                 },
//                 px: 4,
//                 py: 1.5
//               }}
//               onClick={handleGetStarted}
//             >
//               {isAuthenticated ? 'Go to Dashboard' : 'Get Started'}
//             </Button>
//             {!isAuthenticated && (
//               <Button
//                 variant="outlined"
//                 size="large"
//                 sx={{
//                   borderColor: 'white',
//                   color: 'white',
//                   '&:hover': {
//                     borderColor: 'white',
//                     backgroundColor: 'rgba(255,255,255,0.1)'
//                   },
//                   px: 4,
//                   py: 1.5
//                 }}
//                 onClick={() => navigate('/login')}
//               >
//                 Sign In
//               </Button>
//             )}
//           </Box>
//         </Container>
//       </Box>

//       {/* Features Section */}
//       <Container maxWidth="lg" sx={{ py: 8 }}>
//         <Typography variant="h3" component="h2" textAlign="center" gutterBottom>
//           Why Choose VendorSync?
//         </Typography>
//         <Typography
//           variant="h6"
//           textAlign="center"
//           color="text.secondary"
//           sx={{ mb: 6 }}
//         >
//           Connecting customers with local vendors for a seamless shopping experience
//         </Typography>

//         <Grid container spacing={4}>
//           {features.map((feature, index) => (
//             <Grid item xs={12} md={4} key={index}>
//               <Card
//                 sx={{
//                   height: '100%',
//                   display: 'flex',
//                   flexDirection: 'column',
//                   textAlign: 'center',
//                   p: 2
//                 }}
//               >
//                 <Box sx={{ color: 'primary.main', mb: 2 }}>
//                   {feature.icon}
//                 </Box>
//                 <CardContent sx={{ flexGrow: 1 }}>
//                   <Typography variant="h6" component="h3" gutterBottom>
//                     {feature.title}
//                   </Typography>
//                   <Typography color="text.secondary">
//                     {feature.description}
//                   </Typography>
//                 </CardContent>
//               </Card>
//             </Grid>
//           ))}
//         </Grid>
//       </Container>

//       {/* How It Works Section */}
//       <Box sx={{ backgroundColor: 'grey.50', py: 8 }}>
//         <Container maxWidth="lg">
//           <Typography variant="h3" component="h2" textAlign="center" gutterBottom>
//             How It Works
//           </Typography>

//           <Grid container spacing={4} sx={{ mt: 4 }}>
//             <Grid item xs={12} md={4}>
//               <Paper sx={{ p: 3, textAlign: 'center', height: '100%' }}>
//                 <Typography
//                   variant="h4"
//                   component="div"
//                   sx={{ 
//                     backgroundColor: 'primary.main',
//                     color: 'white',
//                     borderRadius: '50%',
//                     width: 60,
//                     height: 60,
//                     display: 'flex',
//                     alignItems: 'center',
//                     justifyContent: 'center',
//                     mx: 'auto',
//                     mb: 2
//                   }}
//                 >
//                   1
//                 </Typography>
//                 <Typography variant="h6" gutterBottom>
//                   Browse & Select
//                 </Typography>
//                 <Typography color="text.secondary">
//                   Browse vendors and products, add items to your cart from multiple vendors
//                 </Typography>
//               </Paper>
//             </Grid>

//             <Grid item xs={12} md={4}>
//               <Paper sx={{ p: 3, textAlign: 'center', height: '100%' }}>
//                 <Typography
//                   variant="h4"
//                   component="div"
//                   sx={{ 
//                     backgroundColor: 'primary.main',
//                     color: 'white',
//                     borderRadius: '50%',
//                     width: 60,
//                     height: 60,
//                     display: 'flex',
//                     alignItems: 'center',
//                     justifyContent: 'center',
//                     mx: 'auto',
//                     mb: 2
//                   }}
//                 >
//                   2
//                 </Typography>
//                 <Typography variant="h6" gutterBottom>
//                   Place Order
//                 </Typography>
//                 <Typography color="text.secondary">
//                   Schedule pickup time, upload required documents, and place your order
//                 </Typography>
//               </Paper>
//             </Grid>

//             <Grid item xs={12} md={4}>
//               <Paper sx={{ p: 3, textAlign: 'center', height: '100%' }}>
//                 <Typography
//                   variant="h4"
//                   component="div"
//                   sx={{ 
//                     backgroundColor: 'primary.main',
//                     color: 'white',
//                     borderRadius: '50%',
//                     width: 60,
//                     height: 60,
//                     display: 'flex',
//                     alignItems: 'center',
//                     justifyContent: 'center',
//                     mx: 'auto',
//                     mb: 2
//                   }}
//                 >
//                   3
//                 </Typography>
//                 <Typography variant="h6" gutterBottom>
//                   Pickup
//                 </Typography>
//                 <Typography color="text.secondary">
//                   Get notified when ready, visit vendor locations to collect your orders
//                 </Typography>
//               </Paper>
//             </Grid>
//           </Grid>
//         </Container>
//       </Box>

//       {/* CTA Section */}
//       <Box sx={{ py: 8, textAlign: 'center' }}>
//         <Container maxWidth="md">
//           <Typography variant="h4" component="h2" gutterBottom>
//             Ready to Get Started?
//           </Typography>
//           <Typography variant="h6" color="text.secondary" sx={{ mb: 4 }}>
//             Join thousands of satisfied customers and vendors on VendorSync
//           </Typography>

//           <Grid container spacing={2} justifyContent="center">
//             <Grid item>
//               <Card sx={{ p: 3, minWidth: 250 }}>
//                 <Typography variant="h6" gutterBottom>
//                   For Customers
//                 </Typography>
//                 <Typography color="text.secondary" sx={{ mb: 2 }}>
//                   Browse and order from multiple vendors
//                 </Typography>
//                 <Button
//                   variant="contained"
//                   fullWidth
//                   onClick={() => navigate('/register')}
//                 >
//                   Start Shopping
//                 </Button>
//               </Card>
//             </Grid>

//             <Grid item>
//               <Card sx={{ p: 3, minWidth: 250 }}>
//                 <Typography variant="h6" gutterBottom>
//                   For Vendors
//                 </Typography>
//                 <Typography color="text.secondary" sx={{ mb: 2 }}>
//                   Sell your products to more customers
//                 </Typography>
//                 <Button
//                   variant="outlined"
//                   fullWidth
//                   onClick={() => navigate('/register')}
//                 >
//                   Join as Vendor
//                 </Button>
//               </Card>
//             </Grid>
//           </Grid>
//         </Container>
//       </Box>
//     </Box>
//   );
// };

// export default Home;











import React from 'react';
import {
  Container,
  Typography,
  Button,
  Box,
  Grid,
  Card,
  CardContent,
  CardActions,
  Paper,
} from '@mui/material';
import {
  Store,
  ShoppingCart,
  LocalShipping,
  Security,
  Speed,
  Support,
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const Home = () => {
  const navigate = useNavigate();
  const { isAuthenticated, user } = useAuth();

  const features = [
    {
      icon: <Store fontSize="large" color="primary" />,
      title: 'Multi-Vendor Platform',
      description: 'Browse products from multiple verified vendors in one place',
    },
    {
      icon: <ShoppingCart fontSize="large" color="primary" />,
      title: 'Pickup-Based Delivery',
      description: 'Schedule convenient pickup times that work for you',
    },
    {
      icon: <Security fontSize="large" color="primary" />,
      title: 'Document Verification',
      description: 'Upload required documents for pharmacy and restricted items',
    },
    {
      icon: <Speed fontSize="large" color="primary" />,
      title: 'Real-Time Tracking',
      description: 'Track your order status from preparation to pickup',
    },
    {
      icon: <LocalShipping fontSize="large" color="primary" />,
      title: 'Easy Ordering',
      description: 'Simple and intuitive ordering process',
    },
    {
      icon: <Support fontSize="large" color="primary" />,
      title: '24/7 Support',
      description: 'Get help whenever you need it',
    },
  ];

  const handleGetStarted = () => {
    if (isAuthenticated) {
      switch (user?.role) {
        case 'customer':
          navigate('/customer/dashboard');
          break;
        case 'vendor':
          navigate('/vendor/dashboard');
          break;
        case 'admin':
          navigate('/admin/dashboard');
          break;
        default:
          navigate('/dashboard');
      }
    } else {
      navigate('/register');
    }
  };

  return (
    <Container sx={{ mt: 6 }}>
      {/* Hero Section */}
      <Paper sx={{ p: 4, textAlign: 'center', mb: 6 }}>
        <Typography variant="h3" gutterBottom>
          Welcome to VendorSync
        </Typography>
        <Typography variant="h6" gutterBottom>
          Your one-stop platform for multi-vendor pickup-based shopping
        </Typography>
        <Button variant="contained" color="primary" onClick={handleGetStarted} sx={{ mt: 3 }}>
          {isAuthenticated ? 'Go to Dashboard' : 'Get Started'}
        </Button>
        {!isAuthenticated && (
          <Box mt={2}>
            <Button variant="outlined" onClick={() => navigate('/login')}>
              Sign In
            </Button>
          </Box>
        )}
      </Paper>

      {/* Features Section */}
      <Box>
        <Typography variant="h4" gutterBottom textAlign="center" mb={4}>
          Why Choose VendorSync?
        </Typography>
        <Typography variant="body1" textAlign="center" mb={5}>
          Connecting customers with local vendors for a seamless shopping experience
        </Typography>
        <Grid container spacing={4}>
          {features.map((feature, index) => (
            <Grid item xs={12} sm={6} md={4} key={index}>
              <Card sx={{ height: '100%' }}>
                <CardContent sx={{ textAlign: 'center' }}>
                  {feature.icon}
                  <Typography variant="h6" mt={2} gutterBottom>
                    {feature.title}
                  </Typography>
                  <Typography variant="body2">{feature.description}</Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Box>

      {/* How It Works */}
      <Box mt={8} textAlign="center">
        <Typography variant="h4" gutterBottom>
          How It Works
        </Typography>
        <Box mt={3}>
          <Typography variant="h6" gutterBottom>1. Browse &amp; Select</Typography>
          <Typography>Add items to your cart from multiple vendors.</Typography>
          <Typography variant="h6" gutterBottom mt={3}>2. Place Order</Typography>
          <Typography>Schedule pickup time, upload documents, and place your order.</Typography>
          <Typography variant="h6" gutterBottom mt={3}>3. Pickup</Typography>
          <Typography>Get notified when your order is ready for pickup at vendor locations.</Typography>
        </Box>
      </Box>

      {/* CTA Section */}
      <Box mt={8} textAlign="center">
        <Typography variant="h4" gutterBottom>Ready to Get Started?</Typography>
        <Grid container spacing={4} justifyContent="center" mt={2}>
          <Grid item>
            <Button variant="contained" onClick={() => navigate('/register')}>
              Start Shopping (Customers)
            </Button>
          </Grid>
          <Grid item>
            <Button variant="outlined" onClick={() => navigate('/register')}>
              Join as Vendor
            </Button>
          </Grid>
        </Grid>
      </Box>
    </Container>
  );
};

export default Home;
