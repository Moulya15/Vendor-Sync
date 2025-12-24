// import React from 'react';
// import {
//   Container,
//   Typography,
//   Button,
//   Box,
//   Paper,
//   Alert
// } from '@mui/material';
// import { Home, Lock } from '@mui/icons-material';
// import { useNavigate } from 'react-router-dom';
// import { useAuth } from '../../context/AuthContext';

// const Unauthorized = () => {
//   const navigate = useNavigate();
//   const { isAuthenticated, user, logout } = useAuth();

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

//   const handleLogin = () => {
//     logout();
//     navigate('/login');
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
//           <Lock
//             sx={{
//               fontSize: '4rem',
//               color: 'error.main',
//               mb: 2
//             }}
//           />

//           <Typography variant="h4" component="h1" gutterBottom>
//             Access Denied
//           </Typography>

//           <Typography
//             variant="body1"
//             color="text.secondary"
//             sx={{ mb: 3 }}
//           >
//             You don't have permission to access this page.
//           </Typography>

//           {user && (
//             <Alert severity="info" sx={{ mb: 3, textAlign: 'left' }}>
//               <Typography variant="body2">
//                 <strong>Current Role:</strong> {user.role}
//                 <br />
//                 {user.role === 'vendor' && !user.isApproved && (
//                   <>
//                     <strong>Status:</strong> Pending approval
//                     <br />
//                     Your vendor account is waiting for admin approval.
//                   </>
//                 )}
//               </Typography>
//             </Alert>
//           )}

//           <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
//             <Button
//               variant="contained"
//               startIcon={<Home />}
//               onClick={handleGoHome}
//               size="large"
//             >
//               Go to Dashboard
//             </Button>

//             <Button
//               variant="outlined"
//               onClick={handleLogin}
//               size="large"
//             >
//               Login as Different User
//             </Button>
//           </Box>
//         </Paper>
//       </Box>
//     </Container>
//   );
// };

// export default Unauthorized;













import React from 'react';
import {
  Container,
  Typography,
  Button,
  Box,
  Paper,
  Alert,
} from '@mui/material';
import { Home, Lock } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const Unauthorized = () => {
  const navigate = useNavigate();
  const { isAuthenticated, user, logout } = useAuth();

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

  const handleLogin = () => {
    logout();
    navigate('/login');
  };

  return (
    <Container maxWidth="sm" sx={{ mt: 6, textAlign: 'center' }}>
      <Paper sx={{ p: 4 }}>
        <Lock fontSize="large" color="error" />
        <Typography variant="h3" gutterBottom mt={2}>
          Access Denied
        </Typography>
        <Typography gutterBottom>
          You don't have permission to access this page.
        </Typography>
        {user && (
          <Box my={2}>
            <Typography>Current Role: {user.role}</Typography>
            {user.role === 'vendor' && !user.isApproved && (
              <Alert severity="info" sx={{ mt: 1 }}>
                Status: Pending approval<br />
                Your vendor account is waiting for admin approval.
              </Alert>
            )}
          </Box>
        )}
        <Box mt={4}>
          <Button variant="contained" onClick={handleGoHome} size="large" sx={{ mr: 2 }}>
            Go to Dashboard
          </Button>
          <Button variant="outlined" onClick={handleLogin} size="large">
            Login as Different User
          </Button>
        </Box>
      </Paper>
    </Container>
  );
};

export default Unauthorized;
