// import React from 'react';

// const ManageOrders = () => {
//   return <div>ManageOrders component coming soon.</div>;
// };

// export default ManageOrders;







import React, { useEffect } from 'react';
import {
  Box,
  Typography,
  List,
  ListItem,
  ListItemText,
  Divider,
  CircularProgress,
} from '@mui/material';
import { useAdmin } from '../../context/AdminContext';

const ManageOrders = () => {
  const { orders, fetchOrders, isLoading, error } = useAdmin();

  useEffect(() => {
    fetchOrders();
  }, []);

  if (isLoading) {
    return (
      <Box textAlign="center" mt={4}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box p={3}>
      <Typography variant="h4" gutterBottom>
        Manage Orders
      </Typography>
      {error && (
        <Typography color="error" gutterBottom>
          {error}
        </Typography>
      )}
      {orders.length === 0 ? (
        <Typography>No orders available.</Typography>
      ) : (
        <List>
          {orders.map((order) => (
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

export default ManageOrders;
