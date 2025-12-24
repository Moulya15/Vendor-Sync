import React, { useEffect } from 'react';
import {
  Box, Typography, List,
  ListItem, ListItemText,
  Divider, CircularProgress
} from '@mui/material';
import { useAdmin } from '../../context/AdminContext';

const AdminOrders = () => {
  const { orders, fetchAllOrders, isLoading } = useAdmin();

  useEffect(() => {
    fetchAllOrders();
  }, []);

  if (isLoading) return <Box textAlign="center" mt={4}><CircularProgress /></Box>;

  return (
    <Box p={3}>
      <Typography variant="h4" gutterBottom>All Orders</Typography>
      {orders.length === 0 ? (
        <Typography>No orders found.</Typography>
      ) : (
        <List>
          {orders.map(order => (
            <React.Fragment key={order._id}>
              <ListItem>
                <ListItemText
                  primary={`Order #${order.orderNumber}`}
                  secondary={`Status: ${order.status}`}
                />
              </ListItem>
              <Divider />
            </React.Fragment>
          ))}
        </List>
      )}
    </Box>
  );
};

export default AdminOrders;
