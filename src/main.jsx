
import { createRoot } from "react-dom/client";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import App from "./views/Home/Home.jsx";
import Dashboard from "./views/Dashboard/Dashboard.jsx";
import VehicleExit from "./views/VehicleExit/VehicleExit.jsx";
import VehicleStatus from "./views/VehicleStatus/VehicleStatus.jsx";

createRoot(document.getElementById("root")).render(
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/exit" element={<VehicleExit />} />
        <Route path="/status" element={<VehicleStatus />} />
      </Routes>
    </BrowserRouter>
);
