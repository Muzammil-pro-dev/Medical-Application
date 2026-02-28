import React from 'react';
import Header from "../Components/Header";
import Hero from "../Components/Hero";
import Footer from "../Components/Footer";
import { Container, Grid, Typography, Box, Paper } from '@mui/material';
import HealthAndSafetyIcon from '@mui/icons-material/HealthAndSafety';
import AssignmentIcon from '@mui/icons-material/Assignment';
import StorageIcon from '@mui/icons-material/Storage';

const Home = () => {
    const features = [
        {
            title: "Smart Registry",
            desc: "Effortlessly manage patient records with real-time Firestore sync.",
            icon: <StorageIcon sx={{ fontSize: 40, color: '#1a237e' }} />
        },
        {
            title: "Digital Prescriptions",
            desc: "Generate professional PDF prescriptions in one click for patients.",
            icon: <AssignmentIcon sx={{ fontSize: 40, color: '#1a237e' }} />
        },
        {
            title: "Medical Timeline",
            desc: "Track patient history through an interactive visual journey.",
            icon: <HealthAndSafetyIcon sx={{ fontSize: 40, color: '#1a237e' }} />
        }
    ];

    return (
        <Box sx={{ bgcolor: '#f4f7fe', minHeight: '100vh' }}>
            <Header />
            <main>
                <Hero />
                
                {/* Features Section */}
                <Container sx={{ py: 10 }}>
                    <Typography variant="h3" align="center" sx={{ fontWeight: 'bold', mb: 2, color: '#1a237e' }}>
                        Why Choose Our System?
                    </Typography>
                    <Typography variant="h6" align="center" color="textSecondary" sx={{ mb: 6 }}>
                        Streamlining healthcare management for doctors and patients.
                    </Typography>

                    <Grid container spacing={4}>
                        {features.map((f, index) => (
                            <Grid item xs={12} md={4} key={index}>
                                <Paper elevation={0} sx={{ 
                                    p: 4, 
                                    textAlign: 'center', 
                                    borderRadius: '20px',
                                    transition: '0.3s',
                                    '&:hover': { transform: 'translateY(-10px)', boxShadow: '0px 10px 30px rgba(0,0,0,0.1)' }
                                }}>
                                    <Box sx={{ mb: 2 }}>{f.icon}</Box>
                                    <Typography variant="h5" fontWeight="bold" gutterBottom>
                                        {f.title}
                                    </Typography>
                                    <Typography variant="body1" color="textSecondary">
                                        {f.desc}
                                    </Typography>
                                </Paper>
                            </Grid>
                        ))}
                    </Grid>
                </Container>
            </main>
            <Footer />
        </Box>
    );
};

export default Home;