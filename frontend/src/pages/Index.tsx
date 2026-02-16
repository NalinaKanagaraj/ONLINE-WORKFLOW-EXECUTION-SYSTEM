import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./Login";
import Register from "./Register";
import NotFound from "./NotFound";
import ResetPassword from "./ResetPassword"; // create this file

const Index = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/reset-password" element={<ResetPassword />} />

        {/* Optional: role dashboards */}
        <Route path="/admin" element={<div>Admin Dashboard</div>} />
        <Route path="/teacher" element={<div>Teacher Dashboard</div>} />
        <Route path="/student" element={<div>Student Dashboard</div>} />

        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
};

export default Index;
