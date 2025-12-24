// import React, { useState, useEffect } from 'react';
// import {
//   Box, Typography, TextField, Button,
//   Alert, Paper
// } from '@mui/material';
// import { useAuth } from '../../context/AuthContext';

// const CustomerProfile = () => {
//   const { user, updateProfile } = useAuth();
//   const [name, setName] = useState(user?.name || '');
//   const [phone, setPhone] = useState(user?.phone || '');
//   const [success, setSuccess] = useState('');
//   const [error, setError] = useState('');

//   const handleSave = async () => {
//     setError('');
//     setSuccess('');
//     const result = await updateProfile({ name, phone });
//     if (result.success) {
//       setSuccess('Profile updated successfully');
//     } else {
//       setError(result.error || 'Failed to update profile');
//     }
//   };

//   return (
//     <Paper sx={{ p: 3, maxWidth: 600, margin: 'auto' }}>
//       <Typography variant="h4" gutterBottom>My Profile</Typography>
//       {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
//       {success && <Alert severity="success" sx={{ mb: 2 }}>{success}</Alert>}
//       <Box component="form" sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
//         <TextField
//           label="Full Name"
//           value={name}
//           onChange={e => setName(e.target.value)}
//           fullWidth
//         />
//         <TextField
//           label="Phone Number"
//           value={phone}
//           onChange={e => setPhone(e.target.value)}
//           fullWidth
//         />
//         <Button variant="contained" onClick={handleSave}>Save</Button>
//       </Box>
//     </Paper>
//   );
// };

// export default CustomerProfile;



















import React, { useState } from 'react';
import {
  Box, Typography, TextField,
  Button, Alert, Paper
} from '@mui/material';
import { useAuth } from '../../context/AuthContext';

const CustomerProfile = () => {
  const { user, updateProfile } = useAuth();
  const [name, setName] = useState(user?.name || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');

  const handleSave = async () => {
    setError('');
    setSuccess('');
    const result = await updateProfile({ name, phone });
    if (result.success) setSuccess('Profile updated successfully');
    else setError(result.error || 'Failed to update profile');
  };

  return (
    <Box p={3}>
      <Typography variant="h4" gutterBottom>My Profile</Typography>
      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
      {success && <Alert severity="success" sx={{ mb: 2 }}>{success}</Alert>}
      <Paper sx={{ p: 3 }}>
        <TextField label="Name" value={name} onChange={e => setName(e.target.value)} fullWidth margin="normal" />
        <TextField label="Phone" value={phone} onChange={e => setPhone(e.target.value)} fullWidth margin="normal" />
        <Button variant="contained" color="primary" onClick={handleSave}>Save</Button>
      </Paper>
    </Box>
  );
};

export default CustomerProfile;
