import React, { useState } from 'react';
import { Box, CssBaseline, Drawer, IconButton, useMediaQuery, useTheme } from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import Sidebar from "../Components/Sidebar";
import DashboardHeader from "../Components/DashboardHeader";

const drawerWidth = 260;

const DashboardLayout = ({ children }) => {
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down('md'));
    const [mobileOpen, setMobileOpen] = useState(false);

    const handleDrawerToggle = () => {
        setMobileOpen(!mobileOpen);
    };

    return (
        <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: '#f4f7fe' }}>
            <CssBaseline />

            {/* Mobile Menu Button - Sirf mobile par nazar ayega */}
            {isMobile && (
                <IconButton
                    color="inherit"
                    aria-label="open drawer"
                    edge="start"
                    onClick={handleDrawerToggle}
                    sx={{
                        position: 'fixed',
                        top: 10,
                        left: 10,
                        zIndex: 1301, // Header se upar
                        bgcolor: 'white',
                        boxShadow: 2,
                        '&:hover': { bgcolor: '#f5f5f5' }
                    }}
                >
                    <MenuIcon />
                </IconButton>
            )}

            {/* Sidebar Section */}
            <Box
                component="nav"
                sx={{ width: { md: drawerWidth }, flexShrink: { md: 0 } }}
            >
                {/* Mobile Drawer */}
                <Drawer
                    variant="temporary"
                    open={mobileOpen}
                    onClose={handleDrawerToggle}
                    ModalProps={{ keepMounted: true }}
                    sx={{
                        display: { xs: 'block', md: 'none' },
                        '& .MuiDrawer-paper': {
                            boxSizing: 'border-box',
                            width: drawerWidth,
                            bgcolor: '#1a237e',
                            color: 'white'
                        },
                    }}
                >
                    <Sidebar closeMobile={() => setMobileOpen(false)} />
                </Drawer>

                {/* Desktop Sidebar (Fixed) */}
                <Drawer
                    variant="permanent"
                    sx={{
                        display: { xs: 'none', md: 'block' },
                        '& .MuiDrawer-paper': {
                            boxSizing: 'border-box',
                            width: drawerWidth,
                            bgcolor: '#1a237e',
                            border: 'none',
                            // Position fixed hatane se layout automatic space bana lega
                        },
                    }}
                    open
                >
                    <Sidebar />
                </Drawer>
            </Box>

            {/* Main Content Area */}
            <Box
                component="main"
                sx={{
                    flexGrow: 1,
                    width: { md: `calc(100% - ${drawerWidth}px)` },
                    minHeight: '100vh',
                    display: 'flex',
                    flexDirection: 'column',
                    overflowX: 'hidden' // Horizontal scroll hatane ke liye
                }}
            >
                {/* Header - Isko sticky rakha hai */}
                <Box sx={{
                    position: 'sticky',
                    top: 0,
                    zIndex: 1100,
                    bgcolor: 'white',
                    boxShadow: '0px 2px 4px rgba(0,0,0,0.05)'
                }}>
                    <DashboardHeader />
                </Box>

                {/* Page content - Spacing aur Alignment Fix */}
                <Box sx={{
                    p: { xs: 2, sm: 3, md: 4 },
                    flexGrow: 1,
                    mt: isMobile ? 5 : 0 // Mobile par button ki jagah chhorne ke liye
                }}>
                    {children}
                </Box>
            </Box>
        </Box>
    );
};

export default DashboardLayout;