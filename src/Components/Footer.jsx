import React from 'react';
import { Box, Typography, Container, Link } from '@mui/material';

const Footer = () => {
    return (
        <Box
            component="footer"
            sx={{
                py: 2,
                px: 2,
                mt: 'auto', // Isse footer bottom par rahay ga
                backgroundColor: '#f8f9fa',
                borderTop: '1px solid #ddd',
                textAlign: 'center'
            }}
        >
            <Container maxWidth="lg">
                <Typography variant="body2" color="text.secondary">
                    © {new Date().getFullYear()} <strong>MedSync</strong>. All rights reserved.
                </Typography>
                <Box sx={{ mt: 0.5 }}>
                    <Link href="#" color="inherit" sx={{ mx: 1, fontSize: '0.8rem', textDecoration: 'none' }}>
                        Privacy Policy
                    </Link>
                    |
                    <Link href="#" color="inherit" sx={{ mx: 1, fontSize: '0.8rem', textDecoration: 'none' }}>
                        Support
                    </Link>
                </Box>
            </Container>
        </Box>
    );
};

export default Footer;