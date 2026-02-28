import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
    Box, List, ListItem, ListItemButton, ListItemIcon,
    ListItemText, Typography, Divider
} from '@mui/material';
import DashboardIcon from '@mui/icons-material/Dashboard';
import PeopleIcon from '@mui/icons-material/People';
import EventNoteIcon from '@mui/icons-material/EventNote';
import ReceiptLongIcon from '@mui/icons-material/ReceiptLong';
import HistoryIcon from '@mui/icons-material/History';
import LogoutIcon from '@mui/icons-material/Logout';
import { auth } from '../firebase/firebaseConfig';
import { signOut } from 'firebase/auth';

const Sidebar = ({ closeMobile }) => {
    const location = useLocation();
    const navigate = useNavigate();

    // Navigation Items according to Hackathon Requirements
    const menuItems = [
        { text: 'Dashboard', icon: <DashboardIcon />, path: '/dashboard' },
        { text: 'Patients', icon: <PeopleIcon />, path: '/patients' },
        { text: 'Appointments', icon: <EventNoteIcon />, path: '/appointments' },
        { text: 'Prescriptions', icon: <ReceiptLongIcon />, path: '/prescriptions' },
        { text: 'Medical History', icon: <HistoryIcon />, path: '/medical-history' },
    ];

    // Professional Logout Logic
    const handleLogout = async () => {
        try {
            await signOut(auth);
            if (closeMobile) closeMobile(); // Mobile drawer close karein
            navigate("/login"); // Single Page Application (SPA) friendly redirect
        } catch (error) {
            console.error("Logout Error:", error);
        }
    };

    return (
        <Box sx={{
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            bgcolor: '#1a237e', // Professional Medical Theme
            color: 'white',
            boxShadow: '4px 0px 10px rgba(0,0,0,0.1)'
        }}>
            {/* Sidebar Header / Logo Section */}
            <Box sx={{ p: 3, textAlign: 'center', mb: 1 }}>
                <Typography variant="h5" sx={{ fontWeight: 800, letterSpacing: 1.5, color: '#fff' }}>
                    MED-SYNC
                </Typography>
                <Typography variant="caption" sx={{ opacity: 0.6, textTransform: 'uppercase', letterSpacing: 1 }}>
                    Management System
                </Typography>
            </Box>

            <Divider sx={{ bgcolor: 'rgba(255,255,255,0.1)', mx: 2 }} />

            {/* Navigation Links Section */}
            <List sx={{ flexGrow: 1, px: 2, mt: 2 }}>
                {menuItems.map((item) => {
                    const isActive = location.pathname === item.path;
                    return (
                        <ListItem key={item.text} disablePadding sx={{ mb: 1 }}>
                            <ListItemButton
                                component={Link}
                                to={item.path}
                                onClick={closeMobile}
                                selected={isActive}
                                sx={{
                                    borderRadius: '12px',
                                    transition: '0.3s',
                                    '&.Mui-selected': {
                                        bgcolor: 'white',
                                        color: '#1a237e',
                                        '& .MuiListItemIcon-root': { color: '#1a237e' },
                                        '&:hover': { bgcolor: '#f0f0f0' },
                                    },
                                    '&:hover': {
                                        bgcolor: 'rgba(255,255,255,0.1)',
                                        transform: 'translateX(5px)'
                                    },
                                }}
                            >
                                <ListItemIcon sx={{
                                    color: isActive ? '#1a237e' : 'white',
                                    minWidth: '40px',
                                    transition: '0.3s'
                                }}>
                                    {item.icon}
                                </ListItemIcon>
                                <ListItemText
                                    primary={item.text}
                                    primaryTypographyProps={{
                                        fontSize: '0.9rem',
                                        fontWeight: isActive ? 700 : 500
                                    }}
                                />
                            </ListItemButton>
                        </ListItem>
                    );
                })}
            </List>

            <Divider sx={{ bgcolor: 'rgba(255,255,255,0.1)', mx: 2 }} />

            {/* Footer / Logout Section */}
            <Box sx={{ p: 2, mb: 1 }}>
                <ListItemButton
                    onClick={handleLogout}
                    sx={{
                        borderRadius: '12px',
                        color: '#ffab91', // Soft Red for Logout
                        '&:hover': {
                            bgcolor: 'rgba(255,87,34,0.1)',
                            color: '#ff5722'
                        },
                    }}
                >
                    <ListItemIcon sx={{ color: 'inherit', minWidth: '40px' }}>
                        <LogoutIcon />
                    </ListItemIcon>
                    <ListItemText primary="Logout Session" primaryTypographyProps={{ fontWeight: 600 }} />
                </ListItemButton>
            </Box>
        </Box>
    );
};

export default Sidebar;