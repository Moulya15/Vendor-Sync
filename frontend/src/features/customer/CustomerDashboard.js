// import React, { useEffect } from 'react';
// import { Typography, Box, Grid, Paper } from '@mui/material';
// import { useAuth } from '../../context/AuthContext';
// import { useOrder } from '../../context/OrderContext';
// import Loader from '../../components/common/Loader';

// const CustomerDashboard = () => {
//   const { user } = useAuth();
//   const { statistics, fetchOrderStatistics, isLoading } = useOrder();

//   useEffect(() => {
//     fetchOrderStatistics();
//   }, []);

//   if (isLoading) return <Loader fullScreen message="Loading dashboard..." />;

//   return (
//     <Box sx={{ p: 4 }}>
//       <Typography variant="h4" gutterBottom>Welcome, {user?.name}</Typography>
//       <Typography variant="h6" gutterBottom>Order Summary</Typography>
//       <Grid container spacing={3}>
//         {Object.entries(statistics).map(([status, value]) => (
//           <Grid item xs={12} sm={6} md={2} key={status}>
//             <Paper sx={{ p: 2, textAlign: 'center' }}>
//               <Typography variant="subtitle1" sx={{ textTransform: 'capitalize' }}>{status.replace('_', ' ')}</Typography>
//               <Typography variant="h5">{value}</Typography>
//             </Paper>
//           </Grid>
//         ))}
//       </Grid>
//     </Box>
//   );
// };

// export default CustomerDashboard;














import React, { useEffect } from 'react';
import { Typography, Box, Grid, Paper } from '@mui/material';
import Loader from '../../components/common/Loader';
import { useAuth } from '../../context/AuthContext';
import { useOrder } from '../../context/OrderContext';

const CustomerDashboard = () => {
  const { user } = useAuth();
  const { statistics, fetchOrderStatistics, isLoading } = useOrder();

  useEffect(() => {
    fetchOrderStatistics();
  }, []);

  if (isLoading) return <Loader />;

  return (
    <Box p={3}>
      <Typography variant="h4" gutterBottom>Welcome, {user?.name}</Typography>
      <Typography variant="h5" gutterBottom>Order Summary</Typography>
      <Grid container spacing={2}>
        {Object.entries(statistics).map(([status, count]) => (
          <Grid item key={status}>
            <Paper sx={{ p: 2, minWidth: 120, textAlign: 'center' }}>
              <Typography variant="subtitle1">{status.replace('_', ' ')}</Typography>
              <Typography variant="h6">{count}</Typography>
            </Paper>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default CustomerDashboard;
