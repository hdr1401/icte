import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/public/Home.jsx";
import PatientLogin from "./pages/patient/PatientLogin.jsx";
import HospitalLogin from "./pages/hospital/HospitalLogin.jsx";
import AdminLogin from "./pages/admin/AdminLogin.jsx";
export default function App() { return <BrowserRouter><header><Link to="/">MediConnect</Link><nav><Link to="/patient/login">Patient</Link><Link to="/hospital/login">Hospital</Link><Link to="/admin/login">Admin</Link></nav></header><main><Routes><Route path="/" element={<Home/>}/><Route path="/patient/login" element={<PatientLogin/>}/><Route path="/hospital/login" element={<HospitalLogin/>}/><Route path="/admin/login" element={<AdminLogin/>}/></Routes></main></BrowserRouter>; }
