// import React from 'react';
// import {
//   Container,
//   Typography,
//   Button,
//   Box,
//   Paper
// } from '@mui/material';
// import { Home, ArrowBack } from '@mui/icons-material';
// import { useNavigate } from 'react-router-dom';
// import { useAuth } from '../../context/AuthContext';

// const NotFound = () => {
//   const navigate = useNavigate();
//   const { isAuthenticated, user } = useAuth();

//   const handleGoHome = () => {
//     if (isAuthenticated && user) {
//       switch (user.role) {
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
//           navigate('/');
//       }
//     } else {
//       navigate('/');
//     }
//   };

//   const handleGoBack = () => {
//     navigate(-1);
//   };

//   return (
//     <Container maxWidth="sm">
//       <Box
//         sx={{
//           display: 'flex',
//           flexDirection: 'column',
//           alignItems: 'center',
//           justifyContent: 'center',
//           minHeight: '60vh',
//           textAlign: 'center'
//         }}
//       >
//         <Paper elevation={3} sx={{ p: 6, width: '100%' }}>
//           <Typography
//             variant="h1"
//             component="h1"
//             sx={{
//               fontSize: '6rem',
//               fontWeight: 'bold',
//               color: 'primary.main',
//               mb: 2
//             }}
//           >
//             404
//           </Typography>

//           <Typography variant="h4" component="h2" gutterBottom>
//             Page Not Found
//           </Typography>

//           <Typography
//             variant="body1"
//             color="text.secondary"
//             sx={{ mb: 4 }}
//           >
//             The page you're looking for doesn't exist or has been moved.
//           </Typography>

//           <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
//             <Button
//               variant="contained"
//               startIcon={<Home />}
//               onClick={handleGoHome}
//               size="large"
//             >
//               Go Home
//             </Button>

//             <Button
//               variant="outlined"
//               startIcon={<ArrowBack />}
//               onClick={handleGoBack}
//               size="large"
//             >
//               Go Back
//             </Button>
//           </Box>
//         </Paper>
//       </Box>
//     </Container>
//   );
// };

// export default NotFound;










import React from 'react';
import {
  Container,
  Typography,
  Button,
  Box,
  Paper,
} from '@mui/material';
import { Home, ArrowBack } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const NotFound = () => {
  const navigate = useNavigate();
  const { isAuthenticated, user } = useAuth();

  const handleGoHome = () => {
    if (isAuthenticated && user) {
      switch (user.role) {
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
          navigate('/');
      }
    } else {
      navigate('/');
    }
  };

  const handleGoBack = () => {
    navigate(-1);
  };

  return (
    <Container maxWidth="sm" sx={{ mt: 6, textAlign: 'center' }}>
      <Paper sx={{ p: 4 }}>
        <Typography variant="h2" gutterBottom>
          404
        </Typography>
        <Typography variant="h5" gutterBottom>
          Page Not Found
        </Typography>
        <Typography gutterBottom>
          The page you're looking for doesn't exist or has been moved.
        </Typography>
        <Box mt={4}>
          <Button
            variant="contained"
            color="primary"
            startIcon={<Home />}
            onClick={handleGoHome}
            size="large"
            sx={{ mr: 2 }}
          >
            Go Home
          </Button>
          <Button
            variant="outlined"
            startIcon={<ArrowBack />}
            onClick={handleGoBack}
            size="large"
          >
            Go Back
          </Button>
        </Box>
      </Paper>
    </Container>
  );
};

export default NotFound;
