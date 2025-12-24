// import React, { useState } from 'react';
// import {
//   Box, Typography, TextField, Button,
//   Alert, Paper
// } from '@mui/material';
// import { useCart } from '../../context/CartContext';
// import { useOrder } from '../../context/OrderContext';
// import { formatCurrency } from '../../utils/formatCurrency';

// const Checkout = () => {
//   const { items, totalAmount, clearCart } = useCart();
//   const { placeOrder } = useOrder();

//   const [pickupTime, setPickupTime] = useState('');
//   const [instructions, setInstructions] = useState('');
//   const [error, setError] = useState('');
//   const [successMsg, setSuccessMsg] = useState('');
//   const [loading, setLoading] = useState(false);

//   const handlePlaceOrder = async () => {
//     if (!pickupTime) {
//       setError('Please select a pickup time.');
//       return;
//     }
//     setError('');
//     setLoading(true);

//     try {
//       const orderData = {
//         items: items.map(({ product, quantity }) => ({
//           product: product._id,
//           quantity,
//           price: product.price
//         })),
//         totalAmount,
//         scheduledPickupTime: pickupTime,
//         pickupInstructions: instructions,
//         paymentMethod: 'cash_on_pickup' // For simplicity
//       };
//       const result = await placeOrder(orderData);
//       if (result.success) {
//         setSuccessMsg('Order placed successfully!');
//         clearCart();
//       } else {
//         setError(result.error || 'Failed to place order.');
//       }
//     } catch (err) {
//       setError(err.message || 'Error placing order.');
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <Paper sx={{ p: 3 }}>
//       <Typography variant="h4" gutterBottom>Checkout</Typography>
//       {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
//       {successMsg && <Alert severity="success" sx={{ mb: 2 }}>{successMsg}</Alert>}

//       <Typography variant="h6">Order Summary</Typography>
//       <Typography>Total: {formatCurrency(totalAmount)}</Typography>
//       <Box sx={{ mt: 3 }}>
//         <TextField
//           label="Scheduled Pickup Time"
//           type="datetime-local"
//           fullWidth
//           value={pickupTime}
//           onChange={(e) => setPickupTime(e.target.value)}
//           InputLabelProps={{ shrink: true }}
//           sx={{ mb: 2 }}
//         />
//         <TextField
//           label="Pickup Instructions (optional)"
//           multiline
//           rows={3}
//           fullWidth
//           value={instructions}
//           onChange={(e) => setInstructions(e.target.value)}
//         />
//       </Box>
//       <Box sx={{ mt: 3, textAlign: 'right' }}>
//         <Button variant="contained" disabled={loading} onClick={handlePlaceOrder}>
//           {loading ? 'Placing order...' : 'Place Order'}
//         </Button>
//       </Box>
//     </Paper>
//   );
// };

// export default Checkout;














import React, { useState } from 'react';
import { Box, Typography, TextField, Button, Alert, Paper } from '@mui/material';
import { useCart } from '../../context/CartContext';
import { useOrder } from '../../context/OrderContext';
import { formatCurrency } from '../../utils/formatCurrency';

const Checkout = () => {
  const { items, totalAmount, clearCart } = useCart();
  const { placeOrder } = useOrder();
  const [pickupTime, setPickupTime] = useState('');
  const [instructions, setInstructions] = useState('');
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [loading, setLoading] = useState(false);

  const handlePlaceOrder = async () => {
    if (!pickupTime) {
      setError('Please select a pickup time.');
      return;
    }
    setError('');
    setLoading(true);
    try {
      const orderData = {
        items: items.map(({ product, quantity }) => ({
          product: product._id,
          quantity,
          price: product.price
        })),
        totalAmount,
        scheduledPickupTime: pickupTime,
        pickupInstructions: instructions,
        paymentMethod: 'cash_on_pickup'
      };
      const result = await placeOrder(orderData);
      if (result.success) {
        setSuccessMsg('Order placed successfully!');
        clearCart();
      } else {
        setError(result.error || 'Failed to place order.');
      }
    } catch (err) {
      setError(err.message || 'Error placing order.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box p={3}>
      <Typography variant="h4" gutterBottom>Checkout</Typography>
      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
      {successMsg && <Alert severity="success" sx={{ mb: 2 }}>{successMsg}</Alert>}
      <Paper sx={{ p: 3 }}>
        <Typography variant="h6" gutterBottom>Order Summary</Typography>
        <Typography>Total: {formatCurrency(totalAmount)}</Typography>
        <TextField
          label="Pickup Time"
          type="datetime-local"
          value={pickupTime}
          onChange={e => setPickupTime(e.target.value)}
          fullWidth
          margin="normal"
          InputLabelProps={{ shrink: true }}
        />
        <TextField
          label="Pickup Instructions"
          value={instructions}
          onChange={e => setInstructions(e.target.value)}
          fullWidth
          multiline
          rows={4}
          margin="normal"
        />
        <Button
          variant="contained"
          color="primary"
          onClick={handlePlaceOrder}
          disabled={loading}
          sx={{ mt: 2 }}
        >
          {loading ? 'Placing order...' : 'Place Order'}
        </Button>
      </Paper>
    </Box>
  );
};

export default Checkout;
