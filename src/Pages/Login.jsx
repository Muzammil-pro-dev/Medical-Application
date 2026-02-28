import React, { useState } from 'react';
import { auth, db } from '../firebase/firebaseConfig';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import { useNavigate, Link } from 'react-router-dom';
import {
    Container, Paper, TextField, Button, Typography,
    Box, Alert, CircularProgress, InputAdornment, IconButton
} from '@mui/material';
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';
import LockOpenIcon from '@mui/icons-material/LockOpen';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            const userCredential = await signInWithEmailAndPassword(auth, email, password);
            const user = userCredential.user;

            const userDoc = await getDoc(doc(db, "users", user.uid));

            if (userDoc.exists()) {
                // Successful login
                navigate('/dashboard');
            } else {
                setError("Authorized user record not found.");
            }
        } catch (err) {
            // Friendly error messages
            if (err.code === 'auth/user-not-found') setError("No user found with this email.");
            else if (err.code === 'auth/wrong-password') setError("Incorrect password.");
            else setError("Failed to login. Please check your credentials.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <Box sx={{
            minHeight: '100vh',
            display: 'flex',
            alignItems: 'center',
            background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)'
        }}>
            <Container maxWidth="xs">
                <Paper elevation={10} sx={{ p: 4, borderRadius: 5, textAlign: 'center' }}>
                    <Box sx={{ mb: 2 }}>
                        <LockOpenIcon sx={{ fontSize: 50, color: '#1976d2' }} />
                    </Box>
                    <Typography variant="h4" fontWeight="bold" color="primary" gutterBottom>
                        Hospital Portal
                    </Typography>
                    <Typography variant="body2" color="textSecondary" sx={{ mb: 3 }}>
                        Secure access for authorized medical staff only.
                    </Typography>

                    {error && <Alert severity="error" sx={{ mb: 2, textAlign: 'left' }}>{error}</Alert>}

                    <form onSubmit={handleLogin}>
                        <TextField
                            fullWidth label="Email"
                            variant="outlined" margin="normal"
                            value={email} disabled={loading}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                        <TextField
                            fullWidth label="Password"
                            type={showPassword ? 'text' : 'password'}
                            variant="outlined" margin="normal"
                            value={password} disabled={loading}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                            InputProps={{
                                endAdornment: (
                                    <InputAdornment position="end">
                                        <IconButton onClick={() => setShowPassword(!showPassword)}>
                                            {showPassword ? <VisibilityOff /> : <Visibility />}
                                        </IconButton>
                                    </InputAdornment>
                                )
                            }}
                        />

                        <Button
                            type="submit" fullWidth variant="contained"
                            size="large" disabled={loading}
                            sx={{ mt: 3, py: 1.5, borderRadius: 2, fontWeight: 'bold' }}
                        >
                            {loading ? <CircularProgress size={26} color="inherit" /> : 'Sign In'}
                        </Button>

                        <Box sx={{ mt: 3 }}>
                            <Typography variant="body2">
                                New staff member? <Link to="/register" style={{ color: '#1976d2', textDecoration: 'none', fontWeight: 'bold' }}>Request Access</Link>
                            </Typography>
                        </Box>
                    </form>
                </Paper>
            </Container>
        </Box>
    );
};

export default Login;