import React, { useEffect, useState } from 'react';
import DashboardLayout from "../../Layout/DashboardLayout";
import { db } from "../../firebase/firebaseConfig";
import { collection, query, where, getDocs, orderBy } from "firebase/firestore";
import {
    Typography, Paper, Box, MenuItem, Select, FormControl, InputLabel, CircularProgress, Chip
} from '@mui/material';
import {
    Timeline, TimelineItem, TimelineSeparator, TimelineConnector,
    TimelineContent, TimelineDot, TimelineOppositeContent
} from '@mui/lab';
import MedicalServicesIcon from '@mui/icons-material/MedicalServices';
import AssignmentIcon from '@mui/icons-material/Assignment';

const MedicalHistory = () => {
    const [patients, setPatients] = useState([]);
    const [selectedPatient, setSelectedPatient] = useState('');
    const [history, setHistory] = useState([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const fetchPatients = async () => {
            const snap = await getDocs(collection(db, "Patients"));
            setPatients(snap.docs.map(doc => ({ id: doc.id, ...doc.data() })));
        };
        fetchPatients();
    }, []);

    const fetchHistory = async (patientId) => {
        setLoading(true);
        setSelectedPatient(patientId);
        try {
            // 1. Fetch Appointments
            const appQuery = query(collection(db, "Appointments"), where("patientId", "==", patientId));
            const appSnap = await getDocs(appQuery);
            const appData = appSnap.docs.map(doc => ({
                ...doc.data(),
                type: 'Appointment',
                displayDate: doc.data().date // Assuming 'date' is a string from input
            }));

            // 2. Fetch Prescriptions
            const presQuery = query(collection(db, "Prescriptions"), where("patientId", "==", patientId));
            const presSnap = await getDocs(presQuery);
            const presData = presSnap.docs.map(doc => ({
                ...doc.data(),
                type: 'Prescription',
                // Firestore timestamp handling
                displayDate: doc.data().createdAt?.seconds ? new Date(doc.data().createdAt.seconds * 1000).toLocaleDateString() : 'N/A'
            }));

            // Combine and Sort by date
            const combined = [...appData, ...presData].sort((a, b) => new Date(b.displayDate) - new Date(a.displayDate));
            setHistory(combined);
        } catch (error) {
            console.error("Error fetching history:", error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <DashboardLayout>
            <Typography variant="h4" sx={{ mb: 4, fontWeight: 'bold', color: '#1a237e' }}>
                Patient Medical Journey
            </Typography>

            <Paper sx={{ p: 3, mb: 4, borderRadius: '16px', boxShadow: '0px 4px 20px rgba(0,0,0,0.05)' }}>
                <FormControl fullWidth>
                    <InputLabel>Select Patient to View Timeline</InputLabel>
                    <Select
                        value={selectedPatient}
                        label="Select Patient to View Timeline"
                        onChange={(e) => fetchHistory(e.target.value)}
                    >
                        {patients.map(p => <MenuItem key={p.id} value={p.id}>{p.name} ({p.contact})</MenuItem>)}
                    </Select>
                </FormControl>
            </Paper>

            {loading ? (
                <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}><CircularProgress /></Box>
            ) : history.length > 0 ? (
                <Timeline position="alternate">
                    {history.map((item, index) => (
                        <TimelineItem key={index}>
                            <TimelineOppositeContent color="textSecondary" sx={{ m: 'auto 0' }}>
                                {item.displayDate}
                            </TimelineOppositeContent>
                            <TimelineSeparator>
                                <TimelineConnector />
                                <TimelineDot color={item.type === 'Appointment' ? 'primary' : 'secondary'} variant="outlined">
                                    {item.type === 'Appointment' ? <AssignmentIcon /> : <MedicalServicesIcon />}
                                </TimelineDot>
                                <TimelineConnector />
                            </TimelineSeparator>
                            <TimelineContent sx={{ py: '12px', px: 2 }}>
                                <Paper elevation={0} sx={{
                                    p: 2,
                                    bgcolor: item.type === 'Appointment' ? '#e3f2fd' : '#f3e5f5',
                                    borderRadius: '12px',
                                    textAlign: 'left',
                                    border: '1px solid rgba(0,0,0,0.05)'
                                }}>
                                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
                                        <Typography variant="h6" component="span" fontWeight="bold">
                                            {item.type}
                                        </Typography>
                                        <Chip label={item.status || 'Issued'} size="small" variant="filled" sx={{ fontSize: '0.7rem' }} />
                                    </Box>
                                    <Typography variant="body2">
                                        {item.type === 'Appointment'
                                            ? `Consultation with ${item.doctor}`
                                            : `Prescribed: ${item.medicines}`}
                                    </Typography>
                                    {item.notes && (
                                        <Typography variant="caption" sx={{ display: 'block', mt: 1, fontStyle: 'italic', color: 'gray' }}>
                                            Note: {item.notes}
                                        </Typography>
                                    )}
                                </Paper>
                            </TimelineContent>
                        </TimelineItem>
                    ))}
                </Timeline>
            ) : selectedPatient && (
                <Typography align="center" sx={{ mt: 4 }} color="textSecondary">No medical records found for this patient.</Typography>
            )}
        </DashboardLayout>
    );
};

export default MedicalHistory;