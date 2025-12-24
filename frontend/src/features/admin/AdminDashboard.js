import React, { useEffect } from 'react';
import { Typography, Box, Grid, Paper } from '@mui/material';
import Loader from '../../components/common/Loader';
import { useAdmin } from '../../context/AdminContext';

const AdminDashboard = () => {
  const { dashboardData, fetchDashboardData, isLoading } = useAdmin();

  useEffect(() => {
    fetchDashboardData();
  }, []);

  if (isLoading) return <Loader />;

  return (
    <Box p={3}>
      <Typography variant="h4" gutterBottom>Admin Dashboard</Typography>
      <Grid container spacing={3}>
        <Grid item xs={12} sm={4}>
          <Paper sx={{ p: 2 }}>
            <Typography variant="h6">Total Users</Typography>
            <Typography variant="h3">{dashboardData?.counts?.totalUsers || 0}</Typography>
          </Paper>
        </Grid>
        <Grid item xs={12} sm={4}>
          <Paper sx={{ p: 2 }}>
            <Typography variant="h6">Total Vendors</Typography>
            <Typography variant="h3">{dashboardData?.counts?.totalVendors || 0}</Typography>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
};

export default AdminDashboard;
