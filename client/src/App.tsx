import { Routes, Route, Navigate } from "react-router-dom";
import Signup from "./pages/Signup";
import Signin from "./pages/Signin";  // 🔹 नया signin page
import VerifyOtp from "./pages/VerifyOtp";
import Welcome from "./pages/Welcome";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/signup" />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/signin" element={<Signin />} /> 
      <Route path="/verify-otp" element={<VerifyOtp />} />
      <Route path="/welcome" element={<Welcome />} />
    </Routes>
  );
}
