import React, { useState } from 'react';
import {
  Container, Paper, TextField, Button,
  Typography, Box, Alert, FormControl,
  FormLabel, RadioGroup, FormControlLabel,
  Radio, CircularProgress, MenuItem
} from '@mui/material';
import { useNavigate, Link as RouterLink } from 'react-router-dom';
import { Formik, Form } from 'formik';
import { useAuth } from '../../context/AuthContext';
import { registerSchema } from '../../utils/validation';
import { CATEGORY_LABELS } from '../../utils/constants';
import FileUpload from '../../components/common/FileUpload';

const Register = () => {
  const navigate = useNavigate();
  const { error, clearError, register: registerUser } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const [businessLicense, setBusinessLicense] = useState(null);
  const [fileError, setFileError] = useState(null);

  // Handles business license selection
  const handleBusinessLicenseChange = (files) => {
    setBusinessLicense(files?.[0] || null);
    setFileError(null);
  };

  // Custom submit handler that wraps all fields and file into FormData
  const handleSubmit = async (values, { setFieldError }) => {
    clearError();
    setFileError(null);

    if (values.role === 'vendor' && !businessLicense) {
      setFileError('Business license is required for vendors');
      return;
    }

    setIsLoading(true);
    try {
      // Remove confirmPassword from userData as it's not needed on backend
      const { confirmPassword, ...userData } = values;
      
      // Filter out empty strings for optional fields to avoid validation issues
      Object.keys(userData).forEach(key => {
        if (userData[key] === '' || userData[key] === null) {
          delete userData[key];
        }
      });
      
      // Use AuthContext's register function which handles API calls properly
      const result = await registerUser(userData, businessLicense);

      if (result.success) {
        navigate('/dashboard');
      } else {
        // Handle field-specific validation errors
        if (result.errors && Array.isArray(result.errors)) {
          result.errors.forEach(err => {
            if (err.field) {
              if (err.field === 'businessLicense') {
                setFileError(err.message);
              } else {
                setFieldError(err.field, err.message);
              }
            }
          });
        } else if (result.error) {
          // General error message - check if it's field-specific
          if (result.error.toLowerCase().includes('email')) {
            setFieldError('email', result.error);
          } else if (result.error.toLowerCase().includes('business license')) {
            setFileError(result.error);
          } else {
            // General error is already shown via AuthContext error state
            console.error('Registration failed:', result.error);
          }
        }
      }
    } catch (e) {
      console.error('Registration error:', e);
      alert('An unexpected error occurred. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Container maxWidth="sm" sx={{ mt: 4 }}>
      <Paper sx={{ p: 4 }}>
        <Typography variant="h4" gutterBottom>
          Join VendorSync
        </Typography>
        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
        <Formik
          initialValues={{
            name: '',
            email: '',
            password: '',
            confirmPassword: '',
            role: 'customer',
            phone: '',
            businessName: '',
            category: ''
          }}
          validationSchema={registerSchema}
          onSubmit={handleSubmit}
        >
          {({ values, errors, touched, setFieldValue }) => (
            <Form noValidate>
              <TextField
                fullWidth margin="normal" label="Name" name="name"
                value={values.name}
                onChange={e => setFieldValue('name', e.target.value)}
                error={touched.name && Boolean(errors.name)}
                helperText={touched.name && errors.name}
              />
              <TextField
                fullWidth margin="normal" label="Email" name="email" type="email"
                value={values.email}
                onChange={e => setFieldValue('email', e.target.value)}
                error={touched.email && Boolean(errors.email)}
                helperText={touched.email && errors.email}
              />
              <TextField
                fullWidth margin="normal" label="Password" name="password" type="password"
                value={values.password}
                onChange={e => setFieldValue('password', e.target.value)}
                error={touched.password && Boolean(errors.password)}
                helperText={touched.password && errors.password}
              />
              <TextField
                fullWidth margin="normal" label="Confirm Password" name="confirmPassword" type="password"
                value={values.confirmPassword}
                onChange={e => setFieldValue('confirmPassword', e.target.value)}
                error={touched.confirmPassword && Boolean(errors.confirmPassword)}
                helperText={touched.confirmPassword && errors.confirmPassword}
              />
              <FormControl component="fieldset" sx={{ mt: 2 }}>
                <FormLabel component="legend">I want to join as</FormLabel>
                <RadioGroup
                  row
                  aria-label="role"
                  name="role"
                  value={values.role}
                  onChange={e => setFieldValue('role', e.target.value)}
                >
                  <FormControlLabel value="customer" control={<Radio />} label="Customer" />
                  <FormControlLabel value="vendor" control={<Radio />} label="Vendor" />
                </RadioGroup>
              </FormControl>
              {values.role === 'vendor' && (
                <>
                  <TextField
                    fullWidth margin="normal" label="Business Name" name="businessName"
                    value={values.businessName}
                    onChange={e => setFieldValue('businessName', e.target.value)}
                    error={touched.businessName && Boolean(errors.businessName)}
                    helperText={touched.businessName && errors.businessName}
                  />
                  <TextField
                    select fullWidth margin="normal" label="Category" name="category"
                    value={values.category}
                    onChange={e => setFieldValue('category', e.target.value)}
                    error={touched.category && Boolean(errors.category)}
                    helperText={touched.category && errors.category}
                  >
                    {Object.entries(CATEGORY_LABELS).map(([key, label]) =>
                      (<MenuItem key={key} value={key}>{label}</MenuItem>))}
                  </TextField>
                  <Box my={2}>
                    <FileUpload
                      onChange={handleBusinessLicenseChange}
                      accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
                      maxFiles={1}
                    />
                    {fileError && <Typography color="error">{fileError}</Typography>}
                  </Box>
                </>
              )}
              <TextField
                fullWidth margin="normal" label="Phone (Optional)" name="phone"
                value={values.phone}
                onChange={e => setFieldValue('phone', e.target.value)}
                error={touched.phone && Boolean(errors.phone)}
                helperText={touched.phone && errors.phone}
              />
              <Box mt={3}>
                <Button
                  type="submit"
                  fullWidth
                  variant="contained"
                  color="primary"
                  disabled={isLoading}
                >
                  {isLoading ? <CircularProgress size="1rem" /> : 'Create Account'}
                </Button>
              </Box>
              <Box mt={2} textAlign="center">
                <Typography variant="body2">
                  Already have an account?{' '}
                  <RouterLink to="/login" style={{ color: '#1976d2', textDecoration: 'none' }}>
                    Sign In
                  </RouterLink>
                </Typography>
              </Box>
              {values.role === 'vendor' && (
                <Typography variant="caption" color="textSecondary" mt={2} display="block">
                  Note: Your account will be reviewed and you will be notified upon approval.
                </Typography>
              )}
            </Form>
          )}
        </Formik>
      </Paper>
    </Container>
  );
};

export default Register;
