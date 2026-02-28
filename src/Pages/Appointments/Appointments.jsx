import React, { useState, useEffect } from 'react';
import DashboardLayout from "../../Layout/DashboardLayout";
import { db } from "../../firebase/firebaseConfig";
import {
    collection, addDoc, onSnapshot, query, orderBy, updateDoc, doc, serverTimestamp
} from "firebase/firestore";
import {
    Button, Modal, Box, TextField, Typography, MenuItem, Select,
    FormControl, InputLabel, Paper, Table, TableBody, TableCell,
    TableContainer, TableHead, TableRow, Chip, CircularProgress, IconButton
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import CloseIcon from '@mui/icons-material/Close';

const Appointments = () => {
    const [appointments, setAppointments] = useState([]);
    const [patients, setPatients] = useState([]);
    const [open, setOpen] = useState(false);
    const [loading, setLoading] = useState(true);
    const [formData, setFormData] = useState({
        patientId: '',
        date: '',
        time: '',
        doctor: ''
    });

    // 1. Fetch Data (Real-time using onSnapshot)
    useEffect(() => {
        setLoading(true);

        // Fetch Patients once for dropdown
        const fetchPatients = async () => {
            const pSnap = await collection(db, "Patients");
            onSnapshot(pSnap, (snapshot) => {
                setPatients(snapshot.docs.map(d => ({ id: d.id, ...d.data() })));
            });
        };

        // Fetch Appointments in Real-time
        const q = query(collection(db, "Appointments"), orderBy("createdAt", "desc"));
        const unsubscribe = onSnapshot(q, (snapshot) => {
            setAppointments(snapshot.docs.map(d => ({ id: d.id, ...d.data() })));
            setLoading(false);
        });

        fetchPatients();
        return () => unsubscribe();
    }, []);

    // 2. Book Appointment
    const handleBook = async (e) => {
        e.preventDefault();
        try {
            const selectedPatient = patients.find(p => p.id === formData.patientId);
            await addDoc(collection(db, "Appointments"), {
                ...formData,
                patientName: selectedPatient ? selectedPatient.name : "Unknown",
                status: 'Pending',
                createdAt: serverTimestamp()
            });
            setOpen(false);
            setFormData({ patientId: '', date: '', time: '', doctor: '' });
        } catch (error) {
            alert("Error booking appointment: " + error.message);
        }
    };

    // 3. Update Status
    const updateStatus = async (appointmentId, newStatus) => {
        try {
            const appRef = doc(db, "Appointments", appointmentId);
            await updateDoc(appRef, { status: newStatus });
        } catch (error) {
            console.error("Error updating status:", error);
        }
    };

    return (
        <DashboardLayout>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
                <Typography variant="h4" sx={{ fontWeight: 'bold', color: '#1a237e' }}>
                    Appointments
                </Typography>
                <Button
                    variant="contained"
                    startIcon={<AddIcon />}
                    onClick={() => setOpen(true)}
                    sx={{ bgcolor: '#1a237e', px: 3, py: 1, borderRadius: 2, textTransform: 'none' }}
                >
                    Book New Appointment
                </Button>
            </Box>

            {loading ? (
                <Box sx={{ display: 'flex', justifyContent: 'center', mt: 5 }}><CircularProgress /></Box>
            ) : (
                <TableContainer component={Paper} elevation={0} sx={{ borderRadius: 3, border: '1px solid #eee' }}>
                    <Table>
                        <TableHead sx={{ bgcolor: '#f8f9fa' }}>
                            <TableRow>
                                <TableCell><strong>Patient</strong></TableCell>
                                <TableCell><strong>Schedule</strong></TableCell>
                                <TableCell><strong>Doctor</strong></TableCell>
                                <TableCell><strong>Status</strong></TableCell>
                                <TableCell align="center"><strong>Actions</strong></TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {appointments.map((app) => (
                                <TableRow key={app.id} hover>
                                    <TableCell sx={{ fontWeight: 500 }}>{app.patientName}</TableCell>
                                    <TableCell>{app.date} at {app.time}</TableCell>
                                    <TableCell>{app.doctor}</TableCell>
                                    <TableCell>
                                        <Chip
                                            label={app.status}
                                            color={app.status === 'Confirmed' ? 'success' : app.status === 'Cancelled' ? 'error' : 'warning'}
                                            size="small"
                                            sx={{ fontWeight: 'bold' }}
                                        />
                                    </TableCell>
                                    <TableCell align="center">
                                        <Box sx={{ display: 'flex', gap: 1, justifyContent: 'center' }}>
                                            <Button
                                                variant="outlined" color="success" size="small"
                                                disabled={app.status !== 'Pending'}
                                                onClick={() => updateStatus(app.id, 'Confirmed')}
                                            >Confirm</Button>
                                            <Button
                                                variant="outlined" color="error" size="small"
                                                disabled={app.status === 'Cancelled' || app.status === 'Confirmed'}
                                                onClick={() => updateStatus(app.id, 'Cancelled')}
                                            >Cancel</Button>
                                        </Box>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            )}

            {/* Modal remains largely same but with a Close Icon */}
            <Modal open={open} onClose={() => setOpen(false)}>
                <Box sx={{
                    position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
                    width: { xs: '90%', sm: 450 }, bgcolor: 'white', p: 4, borderRadius: 3, boxShadow: 24
                }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                        <Typography variant="h6" fontWeight="bold">New Appointment</Typography>
                        <IconButton onClick={() => setOpen(false)}><CloseIcon /></IconButton>
                    </Box>
                    <form onSubmit={handleBook}>
                        <FormControl fullWidth margin="normal" required>
                            <InputLabel>Select Patient</InputLabel>
                            <Select
                                value={formData.patientId}
                                label="Select Patient"
                                onChange={(e) => setFormData({ ...formData, patientId: e.target.value })}
                            >
                                {patients.map(p => (
                                    <MenuItem key={p.id} value={p.id}>{p.name}</MenuItem>
                                ))}
                            </Select>
                        </FormControl>
                        <TextField
                            fullWidth type="date" margin="normal" required
                            InputLabelProps={{ shrink: true }} label="Date"
                            onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                        />
                        <TextField
                            fullWidth type="time" margin="normal" required
                            InputLabelProps={{ shrink: true }} label="Time"
                            onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                        />
                        <TextField
                            fullWidth label="Doctor Name" margin="normal" required
                            onChange={(e) => setFormData({ ...formData, doctor: e.target.value })}
                        />
                        <Button type="submit" fullWidth variant="contained" sx={{ mt: 3, bgcolor: '#1a237e', py: 1.5, borderRadius: 2 }}>
                            Confirm Booking
                        </Button>
                    </form>
                </Box>
            </Modal>
        </DashboardLayout>
    );
};

export default Appointments;