import React, { useState } from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  IconButton,
  Menu,
  MenuItem,
  Badge,
  Box,
  Container,
  Avatar
} from '@mui/material';
import {
  ShoppingCart,
  AccountCircle,
  Notifications,
  Menu as MenuIcon
} from '@mui/icons-material';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, isAuthenticated, logout } = useAuth();
  const { totalItems } = useCart();
  const [anchorEl, setAnchorEl] = useState(null);

  const handleMenuOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleLogout = () => {
    logout();
    handleMenuClose();
    navigate('/');
  };

  const handleNavigation = (path) => {
    navigate(path);
    handleMenuClose();
  };

  const getNavItems = () => {
    if (!isAuthenticated) return [];

    switch (user?.role) {
      case 'customer':
        return [
          { label: 'Dashboard', path: '/customer/dashboard' },
          { label: 'Browse Vendors', path: '/customer/vendors' },
          { label: 'My Orders', path: '/customer/orders' },
          { label: 'Profile', path: '/customer/profile' }
        ];
      case 'vendor':
        return [
          { label: 'Dashboard', path: '/vendor/dashboard' },
          { label: 'Products', path: '/vendor/products' },
          { label: 'Orders', path: '/vendor/orders' },
          { label: 'Profile', path: '/vendor/profile' }
        ];
      case 'admin':
        return [
          { label: 'Dashboard', path: '/admin/dashboard' },
          { label: 'Users', path: '/admin/users' },
          { label: 'Vendor Approval', path: '/admin/vendors/approval' },
          { label: 'Orders', path: '/admin/orders' },
          { label: 'Reports', path: '/admin/reports' }
        ];
      default:
        return [];
    }
  };

  return (
    <AppBar position="fixed" sx={{ zIndex: 1201 }}>
      <Container maxWidth="lg">
        <Toolbar>
          {/* Logo */}
          <Typography
            variant="h6"
            component="div"
            sx={{ flexGrow: 1, cursor: 'pointer' }}
            onClick={() => navigate('/')}
          >
            VendorSync
          </Typography>

          {/* Navigation Items */}
          {isAuthenticated && (
            <Box sx={{ display: { xs: 'none', md: 'flex' }, gap: 2, mr: 2 }}>
              {getNavItems().map((item) => (
                <Button
                  key={item.path}
                  color="inherit"
                  onClick={() => navigate(item.path)}
                  sx={{
                    backgroundColor: location.pathname === item.path ? 'rgba(255,255,255,0.1)' : 'transparent'
                  }}
                >
                  {item.label}
                </Button>
              ))}
            </Box>
          )}

          {/* Right Side Icons */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            {/* Shopping Cart (Customer only) */}
            {user?.role === 'customer' && (
              <IconButton
                color="inherit"
                onClick={() => navigate('/customer/cart')}
              >
                <Badge badgeContent={totalItems} color="error">
                  <ShoppingCart />
                </Badge>
              </IconButton>
            )}

            {/* User Menu */}
            {isAuthenticated ? (
              <>
                <IconButton
                  color="inherit"
                  onClick={handleMenuOpen}
                  aria-label="account menu"
                >
                  <Avatar sx={{ width: 32, height: 32 }}>
                    {user?.name?.charAt(0).toUpperCase()}
                  </Avatar>
                </IconButton>
                <Menu
                  anchorEl={anchorEl}
                  open={Boolean(anchorEl)}
                  onClose={handleMenuClose}
                  transformOrigin={{ horizontal: 'right', vertical: 'top' }}
                  anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
                >
                  <MenuItem disabled>
                    <Typography variant="body2">
                      {user?.name} ({user?.role})
                    </Typography>
                  </MenuItem>
                  {/* Mobile Navigation */}
                  <Box sx={{ display: { xs: 'block', md: 'none' } }}>
                    {getNavItems().map((item) => (
                      <MenuItem
                        key={item.path}
                        onClick={() => handleNavigation(item.path)}
                      >
                        {item.label}
                      </MenuItem>
                    ))}
                  </Box>
                  <MenuItem onClick={handleLogout}>Logout</MenuItem>
                </Menu>
              </>
            ) : (
              <>
                <Button
                  color="inherit"
                  onClick={() => navigate('/login')}
                >
                  Login
                </Button>
                <Button
                  color="inherit"
                  variant="outlined"
                  onClick={() => navigate('/register')}
                  sx={{ ml: 1 }}
                >
                  Register
                </Button>
              </>
            )}
          </Box>
        </Toolbar>
      </Container>
    </AppBar>
  );
};

export default Navbar;