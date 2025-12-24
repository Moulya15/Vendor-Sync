// import React, { useEffect, useState } from 'react';
// import { useParams } from 'react-router-dom';
// import { Box, Typography, Paper, List, ListItem, ListItemText, CircularProgress } from '@mui/material';
// import { useOrder } from '../../context/OrderContext';
// import { formatCurrency } from '../../utils/formatCurrency';

// const OrderDetails = () => {
//   const { orderId } = useParams();
//   const { fetchOrderById } = useOrder();
//   const [order, setOrder] = useState(null);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const fetchDetails = async () => {
//       const result = await fetchOrderById(orderId);
//       if (result.success) {
//         setOrder(result.order);
//       }
//       setLoading(false);
//     };
//     fetchDetails();
//   }, [orderId, fetchOrderById]);

//   if (loading) return <CircularProgress />;

//   if (!order) return <Typography>Order not found.</Typography>;

//   return (
//     <Box sx={{ p: 3 }}>
//       <Typography variant="h4" gutterBottom>Order #{order.orderNumber}</Typography>
//       <Typography variant="subtitle1" gutterBottom>Status: {order.status}</Typography>
//       <Typography variant="h6">Items:</Typography>
//       <Paper variant="outlined" sx={{ mt: 2 }}>
//         <List>
//           {order.items.map(item => (
//             <ListItem key={item.product._id}>
//               <ListItemText
//                 primary={item.product.name}
//                 secondary={`Quantity: ${item.quantity} — Price: ₹${item.price}`}
//               />
//             </ListItem>
//           ))}
//         </List>
//       </Paper>
//       <Typography variant="h6" sx={{ mt: 2 }}>
//         Total Amount: {formatCurrency(order.totalAmount)}
//       </Typography>
//     </Box>
//   );
// };

// export default OrderDetails;







// import React, { useEffect, useState } from 'react';
// import { useParams } from 'react-router-dom';
// import {
//   Box, Typography, Paper,
//   List, ListItem, ListItemText,
//   CircularProgress
// } from '@mui/material';
// import { useOrder } from '../../context/OrderContext';
// import { formatCurrency } from '../../utils/formatCurrency';

// const OrderDetails = () => {
//   const { orderId } = useParams();
//   const { fetchOrderById } = useOrder();
//   const [order, setOrder] = useState(null);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const fetchDetails = async () => {
//       const result = await fetchOrderById(orderId);
//       if (result.success) setOrder(result.order);
//       setLoading(false);
//     };
//     fetchDetails();
//   }, [orderId, fetchOrderById]);

//   if (loading) return <Box textAlign="center" mt={4}><CircularProgress /></Box>;
//   if (!order) return <Typography>Order not found.</Typography>;

//   return (
//     <Box p={3}>
//       <Typography variant="h5">Order #{order.orderNumber}</Typography>
//       <Typography>Status: {order.status}</Typography>
//       <Paper variant="outlined" sx={{ mt: 2, p: 2 }}>
//         <Typography variant="h6" gutterBottom>Items:</Typography>
//         <List>
//           {order.items.map(item => (
//             <ListItem key={item.product._id}>
//               <ListItemText
//                 primary={item.product.name}
//                 secondary={`Quantity: ${item.quantity} | Price: ${formatCurrency(item.price)}`}
//               />
//             </ListItem>
//           ))}
//         </List>
//         <Typography variant="h6" align="right">Total Amount: {formatCurrency(order.totalAmount)}</Typography>
//       </Paper>
//     </Box>
//   );
// };

// export default OrderDetails;














import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import {
  Box, Typography, Paper,
  List, ListItem, ListItemText,
  CircularProgress
} from '@mui/material';
import { useOrder } from '../../context/OrderContext';
import { formatCurrency } from '../../utils/formatCurrency';

const OrderDetails = () => {
  const { orderId } = useParams();
  const { fetchOrderById } = useOrder();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDetails = async () => {
      const result = await fetchOrderById(orderId);
      if (result.success) setOrder(result.order);
      setLoading(false);
    };
    fetchDetails();
  }, [orderId, fetchOrderById]);

  if (loading) return <Box textAlign="center" mt={4}><CircularProgress /></Box>;
  if (!order) return <Typography>Order not found.</Typography>;

  return (
    <Box p={3}>
      <Typography variant="h5">Order #{order.orderNumber}</Typography>
      <Typography>Status: {order.status}</Typography>
      <Paper variant="outlined" sx={{ mt: 2, p: 2 }}>
        <Typography variant="h6" gutterBottom>Items:</Typography>
        <List>
          {order.items.map(item => (
            <ListItem key={item.product._id}>
              <ListItemText
                primary={item.product.name}
                secondary={`Quantity: ${item.quantity} | Price: ${formatCurrency(item.price)}`}
              />
            </ListItem>
          ))}
        </List>
        <Typography variant="h6" align="right">Total Amount: {formatCurrency(order.totalAmount)}</Typography>
      </Paper>
    </Box>
  );
};

export default OrderDetails;
