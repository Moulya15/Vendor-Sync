// // import React, { useEffect } from 'react';
// // import { List, ListItem, ListItemText, Typography, Divider, Box, CircularProgress } from '@mui/material';
// // import { useOrder } from '../../context/OrderContext';

// // const OrdersList = () => {
// //   const { orders, fetchOrders, isLoading } = useOrder();

// //   useEffect(() => {
// //     fetchOrders();
// //   }, []);

// //   if (isLoading) return <Box sx={{ textAlign: 'center', mt: 5 }}><CircularProgress /></Box>;

// //   return (
// //     <Box sx={{ p: 3 }}>
// //       <Typography variant="h5" gutterBottom>Your Orders</Typography>
// //       <List>
// //         {orders.length === 0 && <Typography>No orders found</Typography>}
// //         {orders.map(order => (
// //           <React.Fragment key={order._id}>
// //             <ListItem button component="a" href={`/customer/orders/${order._id}`}>
// //               <ListItemText
// //                 primary={`Order #${order.orderNumber} - ${order.status}`}
// //                 secondary={`Total: ₹${order.totalAmount}`}
// //               />
// //             </ListItem>
// //             <Divider />
// //           </React.Fragment>
// //         ))}
// //       </List>
// //     </Box>
// //   );
// // };

// // export default OrdersList;














// import React, { useEffect } from 'react';
// import {
//   List, ListItem, ListItemText,
//   Typography, Divider, Box, CircularProgress
// } from '@mui/material';
// import { useOrder } from '../../context/OrderContext';

// const OrdersList = () => {
//   const { orders, fetchOrders, isLoading } = useOrder();

//   useEffect(() => {
//     fetchOrders();
//   }, []);

//   if (isLoading) return <Box textAlign="center" mt={4}><CircularProgress /></Box>;

//   return (
//     <Box p={3}>
//       <Typography variant="h4" gutterBottom>Your Orders</Typography>
//       {orders.length === 0 ? (
//         <Typography>No orders found</Typography>
//       ) : (
//         <List>
//           {orders.map(order => (
//             <React.Fragment key={order._id}>
//               <ListItem>
//                 <ListItemText
//                   primary={`Order #${order.orderNumber}`}
//                   secondary={`Status: ${order.status}`}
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

// export default OrdersList;














import React, { useEffect } from 'react';
import {
  List, ListItem, ListItemText,
  Typography, Divider, Box, CircularProgress
} from '@mui/material';
import { useOrder } from '../../context/OrderContext';

const OrdersList = () => {
  const { orders, fetchOrders, isLoading } = useOrder();

  useEffect(() => {
    fetchOrders();
  }, []);

  if (isLoading) return <Box textAlign="center" mt={4}><CircularProgress /></Box>;

  return (
    <Box p={3}>
      <Typography variant="h4" gutterBottom>Your Orders</Typography>
      {orders.length === 0 ? (
        <Typography>No orders found</Typography>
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

export default OrdersList;
