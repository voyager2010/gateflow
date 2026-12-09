import Sidebar from "../../components/Sidebar/Sidebar.jsx";

function VehicleExit() {
    return (
        <div className="gateflow-shell">
            <Sidebar />
            <main className="gateflow-main page-placeholder">
                <div className="page-placeholder__eyebrow">Manage departures</div>
                <h1>Vehicle exit</h1>
                <p>This is the vehicle exit page.</p>
            </main>
        </div>
    );
}

export default VehicleExit;