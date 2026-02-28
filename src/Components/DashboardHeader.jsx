import React from 'react';
import { Box, Typography, IconButton, Avatar, Badge } from '@mui/material';
import NotificationsIcon from '@mui/icons-material/Notifications';

const DashboardHeader = () => {
    return (
        <Box sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            bgcolor: 'white',
            p: 2,
            borderRadius: 3,
            boxShadow: '0 4px 20px rgba(0,0,0,0.05)'
        }}>
            <Box>
                {/* Updated Brand Text */}
                <Typography variant="h6" sx={{ fontWeight: 'bold', color: '#1a237e' }}>
                    Medical Application <span style={{ fontWeight: 400, color: '#9e9e9e', marginLeft: '8px' }}>| Dashboard</span>
                </Typography>
            </Box>

            <Box sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
                <IconButton>
                    <Badge badgeContent={4} color="error">
                        <NotificationsIcon />
                    </Badge>
                </IconButton>

                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                    <Box sx={{ textAlign: 'right', display: { xs: 'none', sm: 'block' } }}>
                        <Typography variant="body2" sx={{ fontWeight: 'bold' }}>Admin Name</Typography>
                        <Typography variant="caption" color="textSecondary">Administrator</Typography>
                    </Box>
                    {/* Profile Icon without Dropdown/Menu */}
                    <Avatar sx={{ bgcolor: '#1a237e', cursor: 'default' }}>A</Avatar>
                </Box>
            </Box>
        </Box>
    );
};

export default DashboardHeader;