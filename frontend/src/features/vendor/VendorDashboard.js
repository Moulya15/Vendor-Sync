// import React, { useEffect } from 'react';
// import { Typography, Box, Grid, Paper } from '@mui/material';
// import { useVendor } from '../../context/VendorContext';
// import Loader from '../../components/common/Loader';

// const VendorDashboard = () => {
//   const { dashboardData, fetchDashboardData, isLoading } = useVendor();

//   useEffect(() => {
//     fetchDashboardData();
//   }, []);

//   if (isLoading) return <Loader fullScreen message="Loading vendor dashboard..." />;

//   return (
//     <Box sx={{ p: 4 }}>
//       <Typography variant="h4" gutterBottom>Vendor Dashboard</Typography>
//       <Typography variant="h6" gutterBottom>Sales Summary (Last 30 Days)</Typography>
//       <Grid container spacing={3}>
//         <Grid item xs={12} sm={6} md={3}>
//           <Paper sx={{ p: 3, textAlign: 'center' }}>
//             <Typography variant="subtitle1">Total Revenue</Typography>
//             <Typography variant="h5">₹{dashboardData?.revenue?.totalRevenue || 0}</Typography>
//           </Paper>
//         </Grid>
//         <Grid item xs={12} sm={6} md={3}>
//           <Paper sx={{ p: 3, textAlign: 'center' }}>
//             <Typography variant="subtitle1">Orders Processed</Typography>
//             <Typography variant="h5">{dashboardData?.revenue?.orderCount || 0}</Typography>
//           </Paper>
//         </Grid>
//         {/* Add more stats as needed */}
//       </Grid>
//     </Box>
//   );
// };

// export default VendorDashboard;
















import React, { useEffect } from 'react';
import { Typography, Box, Grid, Paper } from '@mui/material';
import Loader from '../../components/common/Loader';
import { useVendor } from '../../context/VendorContext';

const VendorDashboard = () => {
  const { dashboardData, fetchDashboardData, isLoading } = useVendor();

  useEffect(() => {
    fetchDashboardData();
  }, []);

  if (isLoading) return <Loader />;

  return (
    <Box p={3}>
      <Typography variant="h4" gutterBottom>
        Vendor Dashboard
      </Typography>
      <Typography variant="h6" gutterBottom>
        Sales Summary (Last 30 Days)
      </Typography>
      <Grid container spacing={3}>
        <Grid item xs={12} sm={6}>
          <Paper sx={{ p: 2 }}>
            <Typography>Total Revenue</Typography>
            <Typography variant="h5">₹{dashboardData?.revenue?.totalRevenue || 0}</Typography>
          </Paper>
        </Grid>
        <Grid item xs={12} sm={6}>
          <Paper sx={{ p: 2 }}>
            <Typography>Orders Processed</Typography>
            <Typography variant="h5">{dashboardData?.revenue?.orderCount || 0}</Typography>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
};

export default VendorDashboard;
