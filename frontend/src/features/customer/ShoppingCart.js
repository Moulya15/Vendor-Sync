// import React from 'react';
// import {
//   Box, Typography, Table, TableBody,
//   TableCell, TableContainer, TableHead,
//   TableRow, Paper, IconButton, Button
// } from '@mui/material';
// import { Add, Remove, Delete } from '@mui/icons-material';
// import { useCart } from '../../context/CartContext';
// import { formatCurrency } from '../../utils/formatCurrency';
// import { useNavigate } from 'react-router-dom';

// const ShoppingCart = () => {
//   const { items, totalAmount, updateQuantity, removeItem, clearCart } = useCart();
//   const navigate = useNavigate();

//   const handleIncrease = (productId, currentQty) => {
//     updateQuantity(productId, currentQty + 1);
//   };

//   const handleDecrease = (productId, currentQty) => {
//     if (currentQty > 1) {
//       updateQuantity(productId, currentQty - 1);
//     }
//   };

//   return (
//     <Box sx={{ p: 3 }}>
//       <Typography variant="h4" gutterBottom>Shopping Cart</Typography>

//       {items.length === 0 ? (
//         <Typography>Your cart is empty</Typography>
//       ) : (
//         <>
//           <TableContainer component={Paper}>
//             <Table>
//               <TableHead>
//                 <TableRow>
//                   <TableCell>Product</TableCell>
//                   <TableCell>Quantity</TableCell>
//                   <TableCell>Price</TableCell>
//                   <TableCell>Subtotal</TableCell>
//                   <TableCell>Actions</TableCell>
//                 </TableRow>
//               </TableHead>
//               <TableBody>
//                 {items.map(({ product, quantity }) => (
//                   <TableRow key={product._id}>
//                     <TableCell>{product.name}</TableCell>
//                     <TableCell>
//                       <IconButton size="small" onClick={() => handleDecrease(product._id, quantity)}><Remove /></IconButton>
//                       {quantity}
//                       <IconButton size="small" onClick={() => handleIncrease(product._id, quantity)}><Add /></IconButton>
//                     </TableCell>
//                     <TableCell>{formatCurrency(product.price)}</TableCell>
//                     <TableCell>{formatCurrency(product.price * quantity)}</TableCell>
//                     <TableCell>
//                       <IconButton size="small" onClick={() => removeItem(product._id)}><Delete /></IconButton>
//                     </TableCell>
//                   </TableRow>
//                 ))}
//               </TableBody>
//             </Table>
//           </TableContainer>

//           <Box sx={{ mt: 3, textAlign: 'right' }}>
//             <Typography variant="h6">Total: {formatCurrency(totalAmount)}</Typography>
//             <Button variant="contained" sx={{ mt: 2 }} onClick={() => navigate('/customer/checkout')}>
//               Proceed to Checkout
//             </Button>
//             <Button variant="outlined" sx={{ mt: 2, ml: 2 }} onClick={() => clearCart()}>
//               Clear Cart
//             </Button>
//           </Box>
//         </>
//       )}
//     </Box>
//   );
// };

// export default ShoppingCart;



















import React from 'react';
import {
  Box, Typography, Table, TableBody, TableCell,
  TableContainer, TableHead, TableRow, Paper,
  IconButton, Button
} from '@mui/material';
import { Add, Remove, Delete } from '@mui/icons-material';
import { useCart } from '../../context/CartContext';
import { formatCurrency } from '../../utils/formatCurrency';
import { useNavigate } from 'react-router-dom';

const ShoppingCart = () => {
  const { items, totalAmount, updateQuantity, removeItem, clearCart, error } = useCart();
  const navigate = useNavigate();

  const handleIncrease = (productId, currentQty) => updateQuantity(productId, currentQty + 1);
  const handleDecrease = (productId, currentQty) => {
    if (currentQty > 1) updateQuantity(productId, currentQty - 1);
  };

  return (
    <Box p={3}>
      <Typography variant="h4" gutterBottom>Shopping Cart</Typography>
      {error && <Typography color="error" gutterBottom>{error}</Typography>}
      {items.length === 0 ? (
        <Typography>Your cart is empty</Typography>
      ) : (
        <>
          <TableContainer component={Paper}>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Product</TableCell>
                  <TableCell align="center">Quantity</TableCell>
                  <TableCell align="right">Price</TableCell>
                  <TableCell align="right">Subtotal</TableCell>
                  <TableCell align="center">Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {items.map(({ product, quantity }) => (
                  <TableRow key={product._id}>
                    <TableCell>{product.name}</TableCell>
                    <TableCell align="center">
                      <IconButton size="small" onClick={() => handleDecrease(product._id, quantity)}><Remove /></IconButton>
                      {quantity}
                      <IconButton size="small" onClick={() => handleIncrease(product._id, quantity)}><Add /></IconButton>
                    </TableCell>
                    <TableCell align="right">{formatCurrency(product.price)}</TableCell>
                    <TableCell align="right">{formatCurrency(product.price * quantity)}</TableCell>
                    <TableCell align="center">
                      <IconButton onClick={() => removeItem(product._id)}><Delete /></IconButton>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
          <Box display="flex" justifyContent="space-between" alignItems="center" mt={2}>
            <Typography variant="h6">Total: {formatCurrency(totalAmount)}</Typography>
            <Box>
              <Button variant="outlined" color="error" onClick={() => clearCart()} sx={{ mr: 2 }}>Clear Cart</Button>
              <Button variant="contained" color="primary" onClick={() => navigate('/checkout')}>Proceed to Checkout</Button>
            </Box>
          </Box>
        </>
      )}
    </Box>
  );
};

export default ShoppingCart;
