// import React, { useEffect } from 'react';
// import {
//   Box, Typography, Grid, Card,
//   CardContent, CardActions, Button
// } from '@mui/material';
// import { useVendor } from '../../context/VendorContext';
// import Loader from '../../components/common/Loader';

// const ProductManagement = () => {
//   const { products, fetchProducts, isLoading, deleteProduct } = useVendor();

//   useEffect(() => {
//     fetchProducts();
//   }, []);

//   const handleDelete = (id) => {
//     if (window.confirm('Are you sure you want to delete this product?')) {
//       deleteProduct(id);
//     }
//   };

//   return (
//     <Box sx={{ p: 3 }}>
//       <Typography variant="h4" gutterBottom>Manage Products</Typography>

//       {isLoading ? (
//         <Loader fullScreen message="Loading your products..." />
//       ) : products.length === 0 ? (
//         <Typography>No products found.</Typography>
//       ) : (
//         <Grid container spacing={3}>
//           {products.map(product => (
//             <Grid item xs={12} sm={6} md={4} key={product._id}>
//               <Card>
//                 <CardContent>
//                   <Typography variant="h6">{product.name}</Typography>
//                   <Typography variant="body2" color="text.secondary" noWrap>
//                     {product.description}
//                   </Typography>
//                   <Typography variant="subtitle1" sx={{ mt: 1 }}>
//                     ₹{product.price}
//                   </Typography>
//                 </CardContent>
//                 <CardActions>
//                   <Button
//                     size="small"
//                     variant="outlined"
//                     href={`/vendor/products/edit/${product._id}`}
//                   >
//                     Edit
//                   </Button>
//                   <Button
//                     size="small"
//                     variant="contained"
//                     color="error"
//                     onClick={() => handleDelete(product._id)}
//                   >
//                     Delete
//                   </Button>
//                 </CardActions>
//               </Card>
//             </Grid>
//           ))}
//         </Grid>
//       )}
//     </Box>
//   );
// };

// export default ProductManagement;














import React, { useEffect } from 'react';
import {
  Box,
  Typography,
  Grid,
  Card,
  CardContent,
  CardActions,
  Button,
  CircularProgress,
} from '@mui/material';
import { useVendor } from '../../context/VendorContext';

const ProductManagement = () => {
  const { products, fetchProducts, isLoading, deleteProduct } = useVendor();

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      deleteProduct(id);
    }
  };

  return (
    <Box p={3}>
      <Typography variant="h4" gutterBottom>
        Manage Products
      </Typography>
      {isLoading ? (
        <CircularProgress />
      ) : products.length === 0 ? (
        <Typography>No products found.</Typography>
      ) : (
        <Grid container spacing={3}>
          {products.map((product) => (
            <Grid item xs={12} sm={6} md={4} key={product._id}>
              <Card>
                <CardContent>
                  <Typography variant="h6">{product.name}</Typography>
                  <Typography>{product.description}</Typography>
                  <Typography variant="subtitle1" mt={1}>₹{product.price}</Typography>
                </CardContent>
                <CardActions>
                  <Button
                    variant="outlined"
                    href={`/vendor/products/edit/${product._id}`}
                  >
                    Edit
                  </Button>
                  <Button variant="outlined" color="error" onClick={() => handleDelete(product._id)}>
                    Delete
                  </Button>
                </CardActions>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}
    </Box>
  );
};

export default ProductManagement;
