import React, { useEffect, useState } from 'react';
import DashboardLayout from "../../Layout/DashboardLayout";
import { db } from "../../firebase/firebaseConfig";
import { collection, onSnapshot, query, orderBy, doc, deleteDoc } from "firebase/firestore";
import {
    Box, Typography, Button, Paper, Table, TableBody,
    TableCell, TableContainer, TableHead, TableRow, Chip,
    TextField, InputAdornment, IconButton, Tooltip
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import SearchIcon from '@mui/icons-material/Search';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import VisibilityIcon from '@mui/icons-material/Visibility';
import PatientForm from "../../Components/PatientForm";

const Patients = () => {
    const [patients, setPatients] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [openModal, setOpenModal] = useState(false);

    useEffect(() => {
        const q = query(collection(db, "Patients"), orderBy("createdAt", "desc"));
        const unsubscribe = onSnapshot(q, (snapshot) => {
            setPatients(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
        });
        return () => unsubscribe();
    }, []);

    // Delete Patient Logic
    const handleDelete = async (id) => {
        if (window.confirm("Are you sure you want to delete this record?")) {
            await deleteDoc(doc(db, "Patients", id));
        }
    };

    // Filtered List based on Search
    const filteredPatients = patients.filter(p =>
        p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.contact.includes(searchTerm)
    );

    return (
        <DashboardLayout>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4, flexWrap: 'wrap', gap: 2 }}>
                <Typography variant="h4" sx={{ fontWeight: 'bold', color: '#1a237e' }}>
                    Patient Registry
                </Typography>
                <Box sx={{ display: 'flex', gap: 2 }}>
                    <TextField
                        size="small"
                        placeholder="Search name or contact..."
                        onChange={(e) => setSearchTerm(e.target.value)}
                        InputProps={{
                            startAdornment: (
                                <InputAdornment position="start">
                                    <SearchIcon />
                                </InputAdornment>
                            ),
                        }}
                        sx={{ bgcolor: 'white', borderRadius: '8px' }}
                    />
                    <Button
                        variant="contained"
                        startIcon={<AddIcon />}
                        onClick={() => setOpenModal(true)}
                        sx={{ bgcolor: '#1a237e', textTransform: 'none', borderRadius: '8px', px: 3 }}
                    >
                        Add Patient
                    </Button>
                </Box>
            </Box>

            <TableContainer component={Paper} sx={{ borderRadius: '16px', border: 'none', boxShadow: '0px 10px 30px rgba(0,0,0,0.03)' }}>
                <Table>
                    <TableHead sx={{ bgcolor: '#f8f9fa' }}>
                        <TableRow>
                            <TableCell sx={{ fontWeight: 700 }}>Patient Name</TableCell>
                            <TableCell sx={{ fontWeight: 700 }}>Age/Gender</TableCell>
                            <TableCell sx={{ fontWeight: 700 }}>Contact</TableCell>
                            <TableCell sx={{ fontWeight: 700 }}>Status</TableCell>
                            <TableCell align="center" sx={{ fontWeight: 700 }}>Actions</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {filteredPatients.map((row) => (
                            <TableRow key={row.id} hover sx={{ '&:last-child td, &:last-child th': { border: 0 } }}>
                                <TableCell sx={{ fontWeight: 500 }}>{row.name}</TableCell>
                                <TableCell>{row.age} yrs / {row.gender}</TableCell>
                                <TableCell>{row.contact}</TableCell>
                                <TableCell>
                                    <Chip label="Active" color="success" size="small" sx={{ fontWeight: 'bold', borderRadius: '6px' }} />
                                </TableCell>
                                <TableCell align="center">
                                    <Tooltip title="View History">
                                        <IconButton color="primary" size="small">
                                            <VisibilityIcon fontSize="small" />
                                        </IconButton>
                                    </Tooltip>
                                    <Tooltip title="Delete">
                                        <IconButton color="error" size="small" onClick={() => handleDelete(row.id)}>
                                            <DeleteOutlineIcon fontSize="small" />
                                        </IconButton>
                                    </Tooltip>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
                {filteredPatients.length === 0 && (
                    <Box sx={{ p: 4, textAlign: 'center' }}>
                        <Typography color="textSecondary">No patients found matching your search.</Typography>
                    </Box>
                )}
            </TableContainer>

            <PatientForm open={openModal} handleClose={() => setOpenModal(false)} />
        </DashboardLayout>
    );
};

export default Patients;