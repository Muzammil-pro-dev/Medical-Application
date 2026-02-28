import React, { useState, useEffect } from 'react';
import DashboardLayout from "../../Layout/DashboardLayout";
import { db } from "../../firebase/firebaseConfig";
import { collection, addDoc, getDocs, query, orderBy, deleteDoc, doc, serverTimestamp } from "firebase/firestore";
import {
    Button, TextField, Typography, Paper, Grid, Box, MenuItem,
    Select, FormControl, InputLabel, Divider, IconButton, Tooltip
} from '@mui/material';
import { jsPDF } from "jspdf";
import "jspdf-autotable";
import ReceiptLongIcon from '@mui/icons-material/ReceiptLong';
import PictureAsPdfIcon from '@mui/icons-material/PictureAsPdf';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';

const Prescriptions = () => {
    const [patients, setPatients] = useState([]);
    const [formData, setFormData] = useState({ patientId: '', medicines: '', instructions: '' });
    const [prescriptions, setPrescriptions] = useState([]);
    const [loading, setLoading] = useState(false);

    const fetchData = async () => {
        try {
            // Patients Fetch
            const pSnap = await getDocs(collection(db, "Patients"));
            setPatients(pSnap.docs.map(d => ({ id: d.id, ...d.data() })));

            // Prescriptions Fetch (Sorted by latest)
            const prQuery = query(collection(db, "Prescriptions"), orderBy("createdAt", "desc"));
            const prSnap = await getDocs(prQuery);
            setPrescriptions(prSnap.docs.map(d => ({ id: d.id, ...d.data() })));
        } catch (error) {
            console.error("Error fetching data:", error);
        }
    };

    useEffect(() => { fetchData(); }, []);

    const handleSave = async (e) => {
        e.preventDefault();
        if (!formData.patientId) return alert("Please select a patient");

        setLoading(true);
        try {
            const selectedPatient = patients.find(p => p.id === formData.patientId);
            const newPres = {
                ...formData,
                patientName: selectedPatient.name,
                createdAt: serverTimestamp(), // Use serverTimestamp for better sorting
                displayDate: new Date().toLocaleDateString(), // For UI display
            };

            await addDoc(collection(db, "Prescriptions"), newPres);
            alert("Prescription Saved Successfully!");

            setFormData({ patientId: '', medicines: '', instructions: '' });
            fetchData();
        } catch (error) {
            console.error("Error saving prescription:", error);
            alert("Error saving: " + error.message);
        } finally {
            setLoading(false);
        }
    };

    // Delete Functionality
    const handleDelete = async (id) => {
        if (window.confirm("Are you sure you want to delete this prescription history?")) {
            try {
                await deleteDoc(doc(db, "Prescriptions", id));
                setPrescriptions(prescriptions.filter(p => p.id !== id)); // Local state update for speed
                alert("Record deleted successfully");
            } catch (error) {
                console.error("Error deleting:", error);
                alert("Could not delete the record.");
            }
        }
    };

    const downloadPDF = (pres) => {
        const doc = new jsPDF();
        doc.setFillColor(26, 35, 126);
        doc.rect(0, 0, 210, 40, 'F');
        doc.setTextColor(255, 255, 255);
        doc.setFontSize(22);
        doc.text("HEALTH-TECH HOSPITAL", 105, 20, { align: "center" });
        doc.setFontSize(10);
        doc.text("Digital Health Solutions | Contact: +92 300 1234567", 105, 28, { align: "center" });

        doc.setTextColor(0, 0, 0);
        doc.setFontSize(12);
        doc.setFont("helvetica", "bold");
        doc.text("PATIENT PRESCRIPTION", 20, 55);
        doc.setLineWidth(0.5);
        doc.line(20, 57, 190, 57);

        doc.setFont("helvetica", "normal");
        doc.text(`Patient Name: ${pres.patientName}`, 20, 68);
        doc.text(`Date: ${pres.displayDate || pres.createdAt}`, 150, 68);

        doc.setFontSize(24);
        doc.setFont("times", "bolditalic");
        doc.text("Rx", 20, 85);

        doc.autoTable({
            startY: 90,
            head: [['Medicine Details', 'Instructions']],
            body: [[pres.medicines, pres.instructions]],
            theme: 'striped',
            headStyles: { fillColor: [26, 35, 126] },
        });

        const finalY = doc.lastAutoTable.finalY + 30;
        doc.setFontSize(10);
        doc.text("__________________________", 140, finalY);
        doc.text("Doctor's Signature", 150, finalY + 5);

        doc.save(`${pres.patientName}_Prescription.pdf`);
    };

    return (
        <DashboardLayout>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 4, gap: 2 }}>
                <ReceiptLongIcon sx={{ fontSize: 40, color: '#1a237e' }} />
                <Typography variant="h4" sx={{ fontWeight: 'bold', color: '#1a237e' }}>
                    Prescription Management
                </Typography>
            </Box>

            <Grid container spacing={3}>
                <Grid item xs={12} md={5}>
                    <Paper elevation={3} sx={{ p: 3, borderRadius: '16px' }}>
                        <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>Issue New Prescription</Typography>
                        <form onSubmit={handleSave}>
                            <FormControl fullWidth margin="normal">
                                <InputLabel>Select Patient</InputLabel>
                                <Select
                                    value={formData.patientId}
                                    label="Select Patient"
                                    onChange={(e) => setFormData({ ...formData, patientId: e.target.value })}
                                    required
                                    disabled={loading}
                                >
                                    {patients.map(p => <MenuItem key={p.id} value={p.id}>{p.name}</MenuItem>)}
                                </Select>
                            </FormControl>
                            <TextField
                                fullWidth
                                label="Medicines & Strength"
                                multiline
                                rows={4}
                                margin="normal"
                                value={formData.medicines}
                                onChange={(e) => setFormData({ ...formData, medicines: e.target.value })}
                                required
                                disabled={loading}
                            />
                            <TextField
                                fullWidth
                                label="Dosage Instructions"
                                margin="normal"
                                value={formData.instructions}
                                onChange={(e) => setFormData({ ...formData, instructions: e.target.value })}
                                required
                                disabled={loading}
                            />
                            <Button
                                type="submit"
                                variant="contained"
                                fullWidth
                                size="large"
                                disabled={loading}
                                sx={{ mt: 3, bgcolor: '#1a237e', py: 1.5, borderRadius: '8px', fontWeight: 'bold' }}
                            >
                                {loading ? "Saving..." : "Save & Sync"}
                            </Button>
                        </form>
                    </Paper>
                </Grid>

                <Grid item xs={12} md={7}>
                    <Paper elevation={3} sx={{ p: 3, borderRadius: '16px', minHeight: '500px' }}>
                        <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>History Logs</Typography>
                        <Divider sx={{ mb: 2 }} />
                        <Box sx={{ maxHeight: '600px', overflowY: 'auto' }}>
                            {prescriptions.length > 0 ? (
                                prescriptions.map((pres) => (
                                    <Box key={pres.id} sx={{
                                        p: 2, mb: 2,
                                        borderRadius: '12px',
                                        bgcolor: '#f8f9fa',
                                        display: 'flex',
                                        justifyContent: 'space-between',
                                        alignItems: 'center',
                                        border: '1px solid #eee',
                                        transition: '0.3s',
                                        '&:hover': { boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }
                                    }}>
                                        <Box>
                                            <Typography variant="subtitle1" fontWeight="bold">{pres.patientName}</Typography>
                                            <Typography variant="caption" color="textSecondary">
                                                {pres.displayDate || "Recent"}
                                            </Typography>
                                        </Box>
                                        <Box sx={{ display: 'flex', gap: 1 }}>
                                            <Tooltip title="Download PDF">
                                                <IconButton
                                                    onClick={() => downloadPDF(pres)}
                                                    sx={{ color: '#1a237e' }}
                                                >
                                                    <PictureAsPdfIcon />
                                                </IconButton>
                                            </Tooltip>
                                            <Tooltip title="Delete Record">
                                                <IconButton
                                                    onClick={() => handleDelete(pres.id)}
                                                    sx={{ color: '#d32f2f' }}
                                                >
                                                    <DeleteOutlineIcon />
                                                </IconButton>
                                            </Tooltip>
                                        </Box>
                                    </Box>
                                ))
                            ) : (
                                <Typography align="center" color="textSecondary" sx={{ mt: 4 }}>
                                    No records found.
                                </Typography>
                            )}
                        </Box>
                    </Paper>
                </Grid>
            </Grid>
        </DashboardLayout>
    );
};

export default Prescriptions;