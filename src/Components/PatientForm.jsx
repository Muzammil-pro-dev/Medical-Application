import React, { useState } from 'react';
import {
    Modal, Box, Typography, TextField,
    Button, Grid, MenuItem, IconButton, CircularProgress
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import { db } from "../firebase/firebaseConfig";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";

// Modal Styling
const style = {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    width: { xs: '90%', sm: 500 },
    bgcolor: 'background.paper',
    borderRadius: '16px',
    boxShadow: '0px 10px 30px rgba(0,0,0,0.1)',
    p: 4,
    outline: 'none',
    maxHeight: '90vh',
    overflowY: 'auto'
};

const PatientForm = ({ open, handleClose }) => {
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        age: '',
        gender: '',
        contact: ''
    });

    const handleSubmit = async (e) => {
        e.preventDefault();

        // Validation for negative age
        if (parseInt(formData.age) < 0) {
            alert("Age cannot be negative");
            return;
        }

        setLoading(true);
        try {
            await addDoc(collection(db, "Patients"), {
                ...formData,
                name: formData.name.trim(),
                age: parseInt(formData.age),
                createdAt: serverTimestamp()
            });

            // Reset form and close modal
            setFormData({ name: '', age: '', gender: '', contact: '' });
            handleClose();
        } catch (err) {
            alert("Error adding patient: " + err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <Modal open={open} onClose={!loading ? handleClose : null}>
            <Box sx={style}>
                {/* Header Section */}
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                    <Typography variant="h6" sx={{ fontWeight: 'bold', color: '#1a237e' }}>
                        Add New Patient
                    </Typography>
                    {!loading && (
                        <IconButton onClick={handleClose} size="small">
                            <CloseIcon />
                        </IconButton>
                    )}
                </Box>

                {/* Form Section */}
                <form onSubmit={handleSubmit}>
                    <Grid container spacing={2}>
                        {/* Full Name */}
                        <Grid item xs={12}>
                            <TextField
                                fullWidth
                                label="Full Name"
                                variant="outlined"
                                required
                                value={formData.name}
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                disabled={loading}
                            />
                        </Grid>

                        {/* Age - Set to xs=6 for side-by-side layout */}
                        <Grid item xs={6}>
                            <TextField
                                fullWidth
                                label="Age"
                                type="number"
                                variant="outlined"
                                required
                                InputProps={{ inputProps: { min: 0 } }}
                                value={formData.age}
                                onKeyDown={(e) => ["e", "E", "+", "-"].includes(e.key) && e.preventDefault()}
                                onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                                disabled={loading}
                            />
                        </Grid>

                        {/* Gender - Set to xs=6 for side-by-side layout */}
                        <Grid item xs={6}>
                            <TextField
                                fullWidth
                                select
                                label="Gender"
                                variant="outlined"
                                required
                                value={formData.gender}
                                onChange={(e) => setFormData({ ...formData, gender: e.target.value })}
                                disabled={loading}
                                SelectProps={{
                                    MenuProps: {
                                        PaperProps: {
                                            style: {
                                                maxHeight: 250,
                                            },
                                        },
                                    },
                                }}
                            >
                                <MenuItem value="Male">Male</MenuItem>
                                <MenuItem value="Female">Female</MenuItem>
                                <MenuItem value="Other">Other</MenuItem>
                            </TextField>
                        </Grid>

                        {/* Contact Number */}
                        <Grid item xs={12}>
                            <TextField
                                fullWidth
                                label="Contact Number"
                                type="tel"
                                variant="outlined"
                                required
                                value={formData.contact}
                                onChange={(e) => setFormData({ ...formData, contact: e.target.value.replace(/[^0-9+]/g, '') })}
                                disabled={loading}
                            />
                        </Grid>

                        {/* Submit Button */}
                        <Grid item xs={12} sx={{ mt: 2 }}>
                            <Button
                                fullWidth
                                variant="contained"
                                type="submit"
                                disabled={loading}
                                sx={{
                                    bgcolor: '#1a237e',
                                    py: 1.5,
                                    borderRadius: '8px',
                                    fontWeight: 'bold',
                                    textTransform: 'none',
                                    fontSize: '1rem',
                                    '&:hover': { bgcolor: '#0d47a1' }
                                }}
                            >
                                {loading ? <CircularProgress size={24} color="inherit" /> : "Register Patient"}
                            </Button>
                        </Grid>
                    </Grid>
                </form>
            </Box>
        </Modal>
    );
};

export default PatientForm;