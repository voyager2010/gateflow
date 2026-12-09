import Sidebar from "../../components/Sidebar/Sidebar.jsx";

function VehicleStatus() {
    return (
        <div className="gateflow-shell">
            <Sidebar />
            <main className="gateflow-main page-placeholder">
                <div className="page-placeholder__eyebrow">Live parking activity</div>
                <h1>Vehicle status</h1>
                <p>This is the vehicle status page.</p>
            </main>
        </div>
    );
}

export default VehicleStatus;