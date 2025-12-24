import React, { useState } from 'react';
import {
  Container, Paper, TextField, Button,
  Typography, Box, Alert, CircularProgress
} from '@mui/material';
import { useNavigate, useLocation, Link as RouterLink } from 'react-router-dom';
import { Formik, Form, Field } from 'formik';
import { useAuth } from '../../context/AuthContext';
import { loginSchema } from '../../utils/validation';

const Login = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { login, error, clearError } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const from = location.state?.from?.pathname || '/dashboard';

  const handleSubmit = async (values, { setFieldError }) => {
    clearError();
    setIsLoading(true);
    try {
      const result = await login(values.email, values.password);
      if (result.success) {
        navigate(from, { replace: true });
      } else {
        if (result.error.includes('email')) setFieldError('email', result.error);
        else if (result.error.includes('password')) setFieldError('password', result.error);
        else alert(result.error);
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Container maxWidth="sm" sx={{ mt: 4 }}>
      <Paper sx={{ p: 4 }}>
        <Typography variant="h4" gutterBottom>Welcome Back</Typography>
        <Typography variant="body1" gutterBottom>Sign in to your VendorSync account</Typography>
        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
        <Formik initialValues={{ email: '', password: '' }} validationSchema={loginSchema} onSubmit={handleSubmit}>
          {({ errors, touched }) => (
            <Form noValidate>
              <Field name="email">{({ field }) => (
                <TextField {...field} fullWidth margin="normal" label="Email" error={touched.email && Boolean(errors.email)} helperText={touched.email && errors.email} />
              )}</Field>
              <Field name="password">{({ field }) => (
                <TextField {...field} fullWidth margin="normal" label="Password" type="password" error={touched.password && Boolean(errors.password)} helperText={touched.password && errors.password} />
              )}</Field>
              <Box mt={3}>
                <Button type="submit" fullWidth variant="contained" color="primary" disabled={isLoading}>{isLoading ? <CircularProgress size="1rem" /> : 'Sign In'}</Button>
              </Box>
              <Box mt={2} textAlign="center">
                <Typography variant="body2">Don't have an account? <RouterLink to="/register" style={{ color: '#1976d2', textDecoration: 'none' }}>Sign Up</RouterLink></Typography>
              </Box>
            </Form>
          )}
        </Formik>
      </Paper>
    </Container>
  );
};

export default Login;
