// import React, { useEffect } from 'react';
// import {
//   Box, Typography, List,
//   ListItem, ListItemText,
//   Button, Divider, CircularProgress
// } from '@mui/material';
// import { useAdmin } from '../../context/AdminContext';

// const VendorApproval = () => {
//   const { pendingVendors, fetchPendingVendors, updateVendorApproval, isLoading } = useAdmin();

//   useEffect(() => {
//     fetchPendingVendors();
//   }, []);

//   const approveVendor = (vendorId) => {
//     updateVendorApproval(vendorId, true);
//   };

//   const rejectVendor = (vendorId) => {
//     updateVendorApproval(vendorId, false);
//   };

//   if (isLoading) return <CircularProgress />;

//   return (
//     <Box sx={{ p: 4 }}>
//       <Typography variant="h4" gutterBottom>Vendor Approval Requests</Typography>

//       {pendingVendors.length === 0 ? (
//         <Typography>No pending vendors to approve.</Typography>
//       ) : (
//         <List>
//           {pendingVendors.map(vendor => (
//             <React.Fragment key={vendor._id}>
//               <ListItem>
//                 <ListItemText
//                   primary={vendor.businessName}
//                   secondary={vendor.email}
//                 />
//                 <Button variant="contained" color="success" onClick={() => approveVendor(vendor._id)} sx={{ mr: 1 }}>
//                   Approve
//                 </Button>
//                 <Button variant="outlined" color="error" onClick={() => rejectVendor(vendor._id)}>
//                   Reject
//                 </Button>
//               </ListItem>
//               <Divider />
//             </React.Fragment>
//           ))}
//         </List>
//       )}
//     </Box>
//   );
// };

// export default VendorApproval;












import React, { useEffect } from 'react';
import {
  Box,
  Typography,
  List,
  ListItem,
  ListItemText,
  Button,
  Divider,
  CircularProgress,
} from '@mui/material';
import { useAdmin } from '../../context/AdminContext';

const VendorApproval = () => {
  const { pendingVendors, fetchPendingVendors, updateVendorApproval, isLoading } = useAdmin();

  useEffect(() => {
    fetchPendingVendors();
  }, []);

  const approveVendor = (vendorId) => {
    updateVendorApproval(vendorId, true);
  };

  const rejectVendor = (vendorId) => {
    updateVendorApproval(vendorId, false);
  };

  if (isLoading) return <CircularProgress />;

  return (
    <Box p={3}>
      <Typography variant="h4" gutterBottom>
        Vendor Approval Requests
      </Typography>
      {pendingVendors.length === 0 ? (
        <Typography>No pending vendors to approve.</Typography>
      ) : (
        <List>
          {pendingVendors.map((vendor) => (
            <React.Fragment key={vendor._id}>
              <ListItem
                secondaryAction={
                  <Box>
                    <Button variant="contained" sx={{ mr: 1 }} onClick={() => approveVendor(vendor._id)}>
                      Approve
                    </Button>
                    <Button variant="outlined" color="error" onClick={() => rejectVendor(vendor._id)}>
                      Reject
                    </Button>
                  </Box>
                }
              >
                <ListItemText
                  primary={vendor.businessName}
                  secondary={`Email: ${vendor.email}`}
                />
              </ListItem>
              <Divider />
            </React.Fragment>
          ))}
        </List>
      )}
    </Box>
  );
};

export default VendorApproval;
