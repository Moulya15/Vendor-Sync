// import React, { useEffect } from 'react';
// import {
//   Box, Typography, List,
//   ListItem, ListItemText,
//   Divider, CircularProgress
// } from '@mui/material';
// import { useVendor } from '../../context/VendorContext';

// const VendorOrders = () => {
//   const { orders, fetchOrders, isLoading } = useVendor();

//   useEffect(() => {
//     fetchOrders();
//   }, []);

//   if (isLoading) return <CircularProgress />;

//   return (
//     <Box sx={{ p: 3 }}>
//       <Typography variant="h4" gutterBottom>Your Orders</Typography>
//       {orders.length === 0 ? (
//         <Typography>No orders yet.</Typography>
//       ) : (
//         <List>
//           {orders.map(order => (
//             <React.Fragment key={order._id}>
//               <ListItem button component="a" href={`/vendor/orders/${order._id}`}>
//                 <ListItemText
//                   primary={`Order #${order.orderNumber} - ${order.status}`}
//                   secondary={`Total ₹${order.totalAmount}`}
//                 />
//               </ListItem>
//               <Divider />
//             </React.Fragment>
//           ))}
//         </List>
//       )}
//     </Box>
//   );
// };

// export default VendorOrders;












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
import { useVendor } from '../../context/VendorContext';

const VendorOrders = () => {
  const { orders, fetchOrders, isLoading } = useVendor();

  useEffect(() => {
    fetchOrders();
  }, []);

  if (isLoading) return <CircularProgress />;

  return (
    <Box p={3}>
      <Typography variant="h4" gutterBottom>
        Your Orders
      </Typography>
      {orders.length === 0 ? (
        <Typography>No orders yet.</Typography>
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

export default VendorOrders;
