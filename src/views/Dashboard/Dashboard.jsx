import Sidebar from "../../components/Sidebar/Sidebar.jsx";

function Dashboard() {
    return (
        <div className="gateflow-shell">
            <Sidebar />
            <main className="gateflow-main page-placeholder">
                <div className="page-placeholder__eyebrow">Your parking overview</div>
                <h1>Dashboard</h1>
                <p>This is the dashboard page.</p>
            </main>
        </div>
    );
}

export default Dashboard;