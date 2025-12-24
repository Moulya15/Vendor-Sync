import React from 'react';
import { Box, Container, Typography, Grid, Link } from '@mui/material';

const Footer = () => {
  return (
    <Box
      component="footer"
      sx={{
        backgroundColor: 'primary.main',
        color: 'white',
        py: 4,
        mt: 'auto'
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={4}>
          <Grid item xs={12} sm={6} md={3}>
            <Typography variant="h6" gutterBottom>
              VendorSync
            </Typography>
            <Typography variant="body2">
              Multi-vendor pickup-based ordering system connecting customers with local vendors.
            </Typography>
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <Typography variant="h6" gutterBottom>
              For Customers
            </Typography>
            <Link href="/customer/vendors" color="inherit" display="block">
              Browse Vendors
            </Link>
            <Link href="/customer/orders" color="inherit" display="block">
              Track Orders
            </Link>
            <Link href="/customer/profile" color="inherit" display="block">
              Manage Profile
            </Link>
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <Typography variant="h6" gutterBottom>
              For Vendors
            </Typography>
            <Link href="/register" color="inherit" display="block">
              Join as Vendor
            </Link>
            <Link href="/vendor/products" color="inherit" display="block">
              Manage Products
            </Link>
            <Link href="/vendor/orders" color="inherit" display="block">
              Manage Orders
            </Link>
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <Typography variant="h6" gutterBottom>
              Support
            </Typography>
            <Link href="/help" color="inherit" display="block">
              Help Center
            </Link>
            <Link href="/contact" color="inherit" display="block">
              Contact Us
            </Link>
            <Link href="/terms" color="inherit" display="block">
              Terms of Service
            </Link>
          </Grid>
        </Grid>

        <Box mt={4} pt={2} borderTop={1} borderColor="rgba(255,255,255,0.1)">
          <Typography variant="body2" align="center">
            © 2025 VendorSync. All rights reserved.
          </Typography>
        </Box>
      </Container>
    </Box>
  );
};

export default Footer;