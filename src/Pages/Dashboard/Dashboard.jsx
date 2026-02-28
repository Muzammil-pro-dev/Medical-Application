import React, { useEffect, useState } from 'react';
import DashboardLayout from "../../Layout/DashboardLayout";
import { db } from "../../firebase/firebaseConfig";
import { collection, getDocs, query, where } from "firebase/firestore";
import { Typography, Grid, Paper, Box, CircularProgress, Avatar } from '@mui/material';
import PeopleAltIcon from '@mui/icons-material/PeopleAlt';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import AssessmentIcon from '@mui/icons-material/Assessment';

const Dashboard = () => {
    const [loading, setLoading] = useState(true);
    const [counts, setCounts] = useState({
        patients: 0,
        appointments: 0,
        pending: 0
    });

    useEffect(() => {
        const fetchDashboardStats = async () => {
            try {
                // 1. Total Patients Count
                const patientSnap = await getDocs(collection(db, "Patients"));

                // 2. Today's Appointments Only (Logic improvement)
                const today = new Date().toISOString().split('T')[0]; // Format: YYYY-MM-DD
                const q = query(collection(db, "Appointments"), where("date", "==", today));
                const appointmentSnap = await getDocs(q);

                // 3. Pending Appointments Count
                const pendingQ = query(collection(db, "Appointments"), where("status", "==", "Pending"));
                const pendingSnap = await getDocs(pendingQ);

                setCounts({
                    patients: patientSnap.size,
                    appointments: appointmentSnap.size,
                    pending: pendingSnap.size
                });
            } catch (error) {
                console.error("Dashboard Stats Error: ", error);
            } finally {
                setLoading(false);
            }
        };

        fetchDashboardStats();
    }, []);

    // Helper component for Stat Cards
    const StatCard = ({ title, value, icon, color }) => (
        <Paper elevation={0} sx={{
            p: 3,
            borderLeft: `6px solid ${color}`,
            borderRadius: '16px',
            bgcolor: 'white',
            boxShadow: '0px 4px 20px rgba(0,0,0,0.05)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            transition: '0.3s',
            '&:hover': { transform: 'translateY(-5px)', boxShadow: '0px 8px 25px rgba(0,0,0,0.1)' }
        }}>
            <Box>
                <Typography color="textSecondary" variant="subtitle2" sx={{ fontWeight: 600, mb: 1 }}>
                    {title}
                </Typography>
                <Typography variant="h3" fontWeight="bold" sx={{ color: '#2c3e50' }}>
                    {value}
                </Typography>
            </Box>
            <Avatar sx={{ bgcolor: `${color}15`, color: color, width: 56, height: 56 }}>
                {icon}
            </Avatar>
        </Paper>
    );

    if (loading) {
        return (
            <DashboardLayout>
                <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '70vh' }}>
                    <CircularProgress sx={{ color: '#1a237e' }} />
                </Box>
            </DashboardLayout>
        );
    }

    return (
        <DashboardLayout>
            <Box sx={{ flexGrow: 1 }}>
                <Typography variant="h4" sx={{ mb: 4, fontWeight: 'bold', color: '#1a237e' }}>
                    Hospital Overview
                </Typography>

                <Grid container spacing={3}>
                    <Grid item xs={12} sm={6} md={4}>
                        <StatCard
                            title="TOTAL PATIENTS"
                            value={counts.patients}
                            icon={<PeopleAltIcon fontSize="large" />}
                            color="#1976d2"
                        />
                    </Grid>

                    <Grid item xs={12} sm={6} md={4}>
                        <StatCard
                            title="TODAY'S APPOINTMENTS"
                            value={counts.appointments}
                            icon={<CalendarMonthIcon fontSize="large" />}
                            color="#2e7d32"
                        />
                    </Grid>

                    <Grid item xs={12} sm={6} md={4}>
                        <StatCard
                            title="PENDING REQUESTS"
                            value={counts.pending}
                            icon={<AssessmentIcon fontSize="large" />}
                            color="#ed6c02"
                        />
                    </Grid>
                </Grid>

                {/* Performance Chart Placeholder or Recent Patients List */}
                <Grid container spacing={3} sx={{ mt: 1 }}>
                    <Grid item xs={12}>
                        <Paper sx={{ p: 3, borderRadius: '16px', boxShadow: '0px 4px 20px rgba(0,0,0,0.05)' }}>
                            <Typography variant="h6" sx={{ mb: 2, fontWeight: 'bold' }}>System Status</Typography>
                            <Box sx={{ p: 2, bgcolor: '#f8f9fa', borderRadius: '8px', border: '1px dashed #ccc' }}>
                                <Typography variant="body2" color="textSecondary" align="center">
                                    Real-time data synchronization active. Firebase connected.
                                </Typography>
                            </Box>
                        </Paper>
                    </Grid>
                </Grid>
            </Box>
        </DashboardLayout>
    );
};

export default Dashboard;