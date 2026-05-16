import { BrowserRouter, Routes, Route } from "react-router-dom";
import UserLogin from "./pages/UserLogin";
import AdminLogin from "./pages/AdminLogin";
import StaffLogin from "./pages/StaffLogin";
import Dashboard from "./pages/Dashboard";
import RenewPass from "./pages/RenewPass";
import Transactions from "./pages/Transactions";
import Staffhomepage from "./pages/Tollcollect";
import Adminhomepage from "./pages/AdminDashboard";
import TariffRules from "./pages/TarriffRules";
import VehicleTracker from "./pages/VehicleTracker";
import ReportsDashboard from "./pages/ReportsDashboard";
import ContactUs from "./pages/ContactUs";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/user" element={<UserLogin />} />
        <Route path="/admin" element={<AdminLogin />} />
        <Route path="/staff" element={<StaffLogin />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/renew" element={<RenewPass />} />
        <Route path="/transactions" element={<Transactions />} />
        <Route path="/staffhomepage" element={<Staffhomepage />} />
        <Route path="/adminhomepage" element={<Adminhomepage />} />
        <Route path="/tariff-rules" element={<TariffRules />} />
        <Route path="/vehicle-tracker" element={<VehicleTracker />} />
        <Route path="/plazas" element={<ReportsDashboard />} />
        <Route path="/contactus" element={<ContactUs />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;