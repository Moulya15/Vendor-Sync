// import React, { useEffect } from 'react';
// import { useParams } from 'react-router-dom';
// import {
//   Box, Typography, Grid,
//   Card, CardMedia, CardContent,
//   CardActions, Button
// } from '@mui/material';
// import { useProduct } from '../../context/ProductContext';
// import { useCart } from '../../context/CartContext';

// const ProductListing = () => {
//   const { vendorId } = useParams();
//   const { products, fetchVendorProducts, isLoading } = useProduct();
//   const { addItem } = useCart();

//   useEffect(() => {
//     if (vendorId) {
//       fetchVendorProducts(vendorId);
//     }
//   }, [vendorId]);

//   const handleAddToCart = (product) => {
//     addItem(product, 1);
//   };

//   return (
//     <Box sx={{ p: 3 }}>
//       <Typography variant="h4" gutterBottom>Products</Typography>
//       <Grid container spacing={3}>
//         {products.length === 0 && !isLoading && (
//           <Typography>No products found for this vendor.</Typography>
//         )}
//         {products.map(product => (
//           <Grid item xs={12} sm={6} md={4} key={product._id}>
//             <Card>
//               <CardMedia
//                 component="img"
//                 height="180"
//                 image={product.images?.[0] || '/placeholder.png'}
//                 alt={product.name}
//               />
//               <CardContent>
//                 <Typography variant="h6">{product.name}</Typography>
//                 <Typography variant="body2" color="text.secondary" noWrap>
//                   {product.description}
//                 </Typography>
//                 <Typography variant="subtitle1" sx={{ mt: 1 }}>
//                   ₹{product.price}
//                 </Typography>
//               </CardContent>
//               <CardActions>
//                 <Button size="small" variant="contained" onClick={() => handleAddToCart(product)}>
//                   Add to Cart
//                 </Button>
//               </CardActions>
//             </Card>
//           </Grid>
//         ))}
//       </Grid>
//     </Box>
//   );
// };

// export default ProductListing;










// import React, { useEffect } from 'react';
// import { useParams } from 'react-router-dom';
// import {
//   Box, Typography, Grid, Card, CardContent,
//   CardActions, Button
// } from '@mui/material';
// import { useProduct } from '../../context/ProductContext';
// import { useCart } from '../../context/CartContext';

// const ProductListing = () => {
//   const { vendorId } = useParams();
//   const { products, fetchVendorProducts, isLoading } = useProduct();
//   const { addItem } = useCart();

//   useEffect(() => {
//     if (vendorId) fetchVendorProducts(vendorId);
//   }, [vendorId]);

//   const handleAddToCart = (product) => {
//     addItem(product, 1);
//   };

//   return (
//     <Box p={3}>
//       <Typography variant="h4" gutterBottom>Products</Typography>
//       {!isLoading && products.length === 0 && <Typography>No products found for this vendor.</Typography>}
//       <Grid container spacing={3}>
//         {products.map(product => (
//           <Grid item xs={12} sm={6} md={4} key={product._id}>
//             <Card>
//               <CardContent>
//                 <Typography variant="h6">{product.name}</Typography>
//                 <Typography variant="body2" color="textSecondary">{product.description}</Typography>
//                 <Typography variant="subtitle1" mt={1}>₹{product.price}</Typography>
//               </CardContent>
//               <CardActions>
//                 <Button size="small" variant="contained" onClick={() => handleAddToCart(product)}>Add to Cart</Button>
//               </CardActions>
//             </Card>
//           </Grid>
//         ))}
//       </Grid>
//     </Box>
//   );
// };

// export default ProductListing;













import React, { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import {
  Box, Typography, Grid, Card, CardContent,
  CardActions, Button
} from '@mui/material';
import { useProduct } from '../../context/ProductContext';
import { useCart } from '../../context/CartContext';

const ProductListing = () => {
  const { vendorId } = useParams();
  const { products, fetchVendorProducts, isLoading } = useProduct();
  const { addItem } = useCart();

  useEffect(() => {
    if (vendorId) fetchVendorProducts(vendorId);
  }, [vendorId]);

  const handleAddToCart = (product) => addItem(product, 1);

  return (
    <Box p={3}>
      <Typography variant="h4" gutterBottom>Products</Typography>
      {!isLoading && products.length === 0 && <Typography>No products found for this vendor.</Typography>}
      <Grid container spacing={3}>
        {products.map(product => (
          <Grid item xs={12} sm={6} md={4} key={product._id}>
            <Card>
              <CardContent>
                <Typography variant="h6">{product.name}</Typography>
                <Typography variant="body2" color="textSecondary">{product.description}</Typography>
                <Typography variant="subtitle1" mt={1}>₹{product.price}</Typography>
              </CardContent>
              <CardActions>
                <Button size="small" variant="contained" onClick={() => handleAddToCart(product)}>Add to Cart</Button>
              </CardActions>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default ProductListing;
