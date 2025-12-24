// import React from 'react';

// const EditProduct = () => {
//   return <div>EditProduct feature page coming soon.</div>;
// };

// export default EditProduct;







import React, { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  TextField,
  Button,
  Paper,
  Alert,
  CircularProgress,
} from '@mui/material';
import { useNavigate, useParams } from 'react-router-dom';
import { useVendor } from '../../context/VendorContext';

const EditProduct = () => {
  const { productId } = useParams();
  const navigate = useNavigate();
  const { products, fetchProducts, updateProduct, isLoading, error } = useVendor();

  const [productData, setProductData] = useState({
    name: '',
    description: '',
    price: '',
    stock: '',
  });
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState('');

  useEffect(() => {
    if (products.length === 0) {
      fetchProducts();
    } else {
      const product = products.find((p) => p._id === productId);
      if (product) {
        setProductData({
          name: product.name,
          description: product.description,
          price: product.price,
          stock: product.stock,
        });
      }
    }
  }, [products, productId, fetchProducts]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProductData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async () => {
    setSaving(true);
    setSaveError('');
    try {
      const result = await updateProduct(productId, productData);
      if (result.success) {
        navigate('/vendor/products');
      } else {
        setSaveError(result.error || 'Failed to update product.');
      }
    } catch (err) {
      setSaveError(err.message);
    } finally {
      setSaving(false);
    }
  };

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
        Edit Product
      </Typography>
      <Paper sx={{ p: 3 }}>
        {(error || saveError) && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error || saveError}
          </Alert>
        )}
        <TextField
          label="Product Name"
          name="name"
          value={productData.name}
          onChange={handleChange}
          fullWidth
          margin="normal"
        />
        <TextField
          label="Description"
          name="description"
          value={productData.description}
          onChange={handleChange}
          fullWidth
          margin="normal"
          multiline
          rows={4}
        />
        <TextField
          label="Price"
          name="price"
          type="number"
          value={productData.price}
          onChange={handleChange}
          fullWidth
          margin="normal"
        />
        <TextField
          label="Stock"
          name="stock"
          type="number"
          value={productData.stock}
          onChange={handleChange}
          fullWidth
          margin="normal"
        />
        <Box mt={2}>
          <Button
            variant="contained"
            color="primary"
            onClick={handleSubmit}
            disabled={saving}
          >
            {saving ? <CircularProgress size={24} /> : 'Save Changes'}
          </Button>
        </Box>
      </Paper>
    </Box>
  );
};

export default EditProduct;
