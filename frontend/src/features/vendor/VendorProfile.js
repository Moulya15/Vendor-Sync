// import React, { useState, useEffect } from 'react';
// import {
//   Box, Paper, Typography,
//   TextField, Button, Alert
// } from '@mui/material';
// import { useVendor } from '../../context/VendorContext';

// const VendorProfile = () => {
//   const { vendor, fetchVendorProfile, updateProfile, error } = useVendor();
//   const [businessName, setBusinessName] = useState('');
//   const [email, setEmail] = useState('');
//   const [successMsg, setSuccessMsg] = useState('');

//   useEffect(() => {
//     fetchVendorProfile();
//   }, []);

//   useEffect(() => {
//     if (vendor) {
//       setBusinessName(vendor.businessName || '');
//       setEmail(vendor.email || '');
//     }
//   }, [vendor]);

//   const handleSave = async () => {
//     setSuccessMsg('');
//     const result = await updateProfile({ businessName });
//     if (result.success) {
//       setSuccessMsg('Profile updated successfully.');
//     }
//   };

//   return (
//     <Paper sx={{ p: 3, maxWidth: 600, mx: 'auto' }}>
//       <Typography variant="h4" gutterBottom>Vendor Profile</Typography>
//       {error && <Alert severity="error">{error}</Alert>}
//       {successMsg && <Alert severity="success">{successMsg}</Alert>}

//       <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
//         <TextField
//           label="Business Name"
//           value={businessName}
//           onChange={e => setBusinessName(e.target.value)}
//           fullWidth
//         />
//         <TextField
//           label="Email"
//           value={email}
//           disabled
//           fullWidth
//         />
//         <Button variant="contained" onClick={handleSave}>
//           Save Changes
//         </Button>
//       </Box>
//     </Paper>
//   );
// };

// export default VendorProfile;














import React, { useState, useEffect } from 'react';
import {
  Box,
  Paper,
  Typography,
  TextField,
  Button,
  Alert,
} from '@mui/material';
import { useVendor } from '../../context/VendorContext';

const VendorProfile = () => {
  const { vendor, fetchVendorProfile, updateProfile, error } = useVendor();
  const [businessName, setBusinessName] = useState('');
  const [email, setEmail] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  useEffect(() => {
    fetchVendorProfile();
  }, []);

  useEffect(() => {
    if (vendor) {
      setBusinessName(vendor.businessName || '');
      setEmail(vendor.email || '');
    }
  }, [vendor]);

  const handleSave = async () => {
    setSuccessMsg('');
    const result = await updateProfile({ businessName });
    if (result.success) {
      setSuccessMsg('Profile updated successfully.');
    }
  };

  return (
    <Box p={3}>
      <Typography variant="h4" gutterBottom>
        Vendor Profile
      </Typography>
      <Paper sx={{ p: 3 }}>
        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
        {successMsg && <Alert severity="success" sx={{ mb: 2 }}>{successMsg}</Alert>}
        <TextField
          label="Business Name"
          value={businessName}
          onChange={(e) => setBusinessName(e.target.value)}
          fullWidth
          margin="normal"
        />
        <TextField
          label="Email"
          value={email}
          disabled
          fullWidth
          margin="normal"
        />
        <Button variant="contained" color="primary" onClick={handleSave}>
          Save Changes
        </Button>
      </Paper>
    </Box>
  );
};

export default VendorProfile;
