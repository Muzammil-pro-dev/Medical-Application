import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { auth } from './firebase/firebaseConfig';
import { useAuthState } from 'react-firebase-hooks/auth';
import './App.css'

import Home from "./Pages/Home";
import Login from "./Pages/Login";
import Register from "./Pages/Register";
import Dashboard from './Pages/Dashboard/Dashboard';
import Patients from "./Pages/patients/Patients";
import MedicalHistory from "./Pages/MedicalHistory/MedicalHistory";
import Prescriptions from "./Pages/Prescriptions/Prescriptions";

const ProtectedRoute = ({ children }) => {
  const [user, loading] = useAuthState(auth);

  if (loading) return <div className="loading-spinner">Loading...</div>;
  if (!user) return <Navigate to="/login" />;

  return children;
};

function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />


        <Route
          path="/dashboard"
          element={<ProtectedRoute><Dashboard /></ProtectedRoute>}
        />
        <Route
          path="/patients"
          element={<ProtectedRoute><Patients /></ProtectedRoute>}
        />
        <Route
          path="/medical-history"
          element={<ProtectedRoute><MedicalHistory /></ProtectedRoute>}
        />
        <Route
          path="/prescriptions"
          element={<ProtectedRoute><Prescriptions /></ProtectedRoute>}
        />

        {/* 404 Redirect */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;