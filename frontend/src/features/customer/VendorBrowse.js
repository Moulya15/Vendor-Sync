// import React, { useEffect, useState } from 'react';
// import {
//   Box, Typography, Grid, Card,
//   CardContent, CardActions, Button
// } from '@mui/material';
// import { useProduct } from '../../context/ProductContext';

// const VendorBrowse = () => {
//   const { vendors, fetchVendors, isLoading } = useProduct();
//   const [error, setError] = useState(null);

//   useEffect(() => {
//     fetchVendors().catch(err => setError(err.message));
//   }, []);

//   return (
//     <Box sx={{ p: 3 }}>
//       <Typography variant="h4" gutterBottom>Vendors</Typography>
//       {error && (
//         <Typography color="error">{error}</Typography>
//       )}
//       <Grid container spacing={3}>
//         {vendors.length === 0 && !isLoading && (
//           <Typography>No vendors found.</Typography>
//         )}
//         {vendors.map(vendor => (
//           <Grid item xs={12} sm={6} md={4} key={vendor._id}>
//             <Card>
//               <CardContent>
//                 <Typography variant="h6">{vendor.businessName}</Typography>
//                 <Typography color="text.secondary">{vendor.category}</Typography>
//                 <Typography variant="body2" noWrap>{vendor.description}</Typography>
//               </CardContent>
//               <CardActions>
//                 <Button variant="contained" size="small" href={`/customer/vendors/${vendor._id}/products`}>
//                   View Products
//                 </Button>
//               </CardActions>
//             </Card>
//           </Grid>
//         ))}
//       </Grid>
//     </Box>
//   );
// };

// export default VendorBrowse;












import React, { useEffect, useState } from 'react';
import { Box, Typography, Grid, Card, CardContent, CardActions, Button } from '@mui/material';
import { useProduct } from '../../context/ProductContext';

const VendorBrowse = () => {
  const { vendors, fetchVendors, isLoading } = useProduct();
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchVendors().catch(err => setError(err.message));
  }, []);

  return (
    <Box p={3}>
      <Typography variant="h4" gutterBottom>Vendors</Typography>
      {error && <Typography color="error">{error}</Typography>}
      {!isLoading && vendors.length === 0 && <Typography>No vendors found.</Typography>}
      <Grid container spacing={3}>
        {vendors.map(vendor => (
          <Grid item xs={12} sm={6} md={4} key={vendor._id}>
            <Card>
              <CardContent>
                <Typography variant="h6">{vendor.businessName}</Typography>
                <Typography variant="body2" color="textSecondary">{vendor.category}</Typography>
                <Typography variant="body2" mt={1}>{vendor.description}</Typography>
              </CardContent>
              <CardActions>
                <Button size="small" href={`/vendors/${vendor._id}/products`}>View Products</Button>
              </CardActions>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default VendorBrowse;
