import React, { useState } from 'react';
import { auth, db } from '../firebase/firebaseConfig';
import { createUserWithEmailAndPassword, updateProfile } from 'firebase/auth';
import { doc, setDoc, serverTimestamp } from 'firebase/firestore';
import { useNavigate, Link } from 'react-router-dom';
import {
    Container, Paper, TextField, Button, Typography,
    Box, MenuItem, Select, FormControl, InputLabel, Alert, CircularProgress, InputAdornment
} from '@mui/material';
import PersonAddIcon from '@mui/icons-material/PersonAdd';

const Register = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        role: 'Patient'
    });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleRegister = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        if (formData.password.length < 6) {
            setError("Password should be at least 6 characters.");
            setLoading(false);
            return;
        }

        try {
            // 1. Create User in Auth
            const userCredential = await createUserWithEmailAndPassword(
                auth, formData.email, formData.password
            );
            const user = userCredential.user;

            // 2. Set Display Name in Firebase Auth (Bonus step for Profile Headers)
            await updateProfile(user, { displayName: formData.name });

            // 3. Save Role and Data in Firestore
            await setDoc(doc(db, "users", user.uid), {
                uid: user.uid,
                name: formData.name,
                email: formData.email,
                role: formData.role,
                status: 'active', // Important for admin control later
                createdAt: serverTimestamp() // Better than new Date() for global consistency
            });

            navigate('/login');
        } catch (err) {
            // User-friendly error mapping
            if (err.code === 'auth/email-already-in-use') setError("This email is already registered.");
            else if (err.code === 'auth/invalid-email') setError("Invalid email address.");
            else setError("Registration failed. Please try again.");
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <Box sx={{
            minHeight: '100vh',
            display: 'flex',
            alignItems: 'center',
            background: 'linear-gradient(135deg, #e0f2f1 0%, #ffffff 100%)',
            py: 4
        }}>
            <Container maxWidth="xs">
                <Paper elevation={10} sx={{ p: 4, borderRadius: 5 }}>
                    <Box sx={{ textAlign: 'center', mb: 3 }}>
                        <PersonAddIcon sx={{ fontSize: 50, color: '#1976d2' }} />
                        <Typography variant="h4" sx={{ fontWeight: 'bold', color: '#1a237e', mt: 1 }}>
                            Join Us
                        </Typography>
                        <Typography variant="body2" color="textSecondary">
                            Create your medical portal account
                        </Typography>
                    </Box>

                    {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

                    <form onSubmit={handleRegister}>
                        <TextField
                            fullWidth label="Full Name" name="name"
                            margin="normal" variant="outlined" required
                            disabled={loading}
                            onChange={handleChange}
                        />
                        <TextField
                            fullWidth label="Email Address" name="email" type="email"
                            margin="normal" variant="outlined" required
                            disabled={loading}
                            onChange={handleChange}
                        />
                        <TextField
                            fullWidth label="Password" name="password" type="password"
                            margin="normal" variant="outlined" required
                            disabled={loading}
                            helperText="Minimum 6 characters"
                            onChange={handleChange}
                        />

                        <FormControl fullWidth margin="normal">
                            <InputLabel>I am a...</InputLabel>
                            <Select
                                name="role"
                                value={formData.role}
                                label="I am a..."
                                onChange={handleChange}
                                disabled={loading}
                            >
                                <MenuItem value="Patient">Patient</MenuItem>
                                <MenuItem value="Doctor">Doctor</MenuItem>
                                <MenuItem value="Receptionist">Receptionist</MenuItem>
                            </Select>
                        </FormControl>

                        <Button
                            type="submit" fullWidth variant="contained"
                            size="large" disabled={loading}
                            sx={{ mt: 3, py: 1.5, borderRadius: 2, fontWeight: 'bold', textTransform: 'none' }}
                        >
                            {loading ? <CircularProgress size={24} color="inherit" /> : 'Create Account'}
                        </Button>

                        <Typography align="center" sx={{ mt: 3, fontSize: '0.9rem' }}>
                            Already part of the team? <Link to="/login" style={{ color: '#1976d2', textDecoration: 'none', fontWeight: 'bold' }}>Login</Link>
                        </Typography>
                    </form>
                </Paper>
            </Container>
        </Box>
    );
};

export default Register;