import { useState } from "react";
import toast, { Toaster } from "react-hot-toast";
import { Bike, CarFront, LogOut, Search } from "lucide-react";
import Sidebar from "../../components/Sidebar/Sidebar.jsx";
import "./VehicleExit.css";

const VEHICLE_ENTRIES_KEY = "gateflow_vehicle_entries";

function readVehicleEntries() {
    const savedEntries = localStorage.getItem(VEHICLE_ENTRIES_KEY);
    const entries = savedEntries ? JSON.parse(savedEntries) : [];

    if (
        !Array.isArray(entries) ||
        entries.some(
            (entry) =>
                !entry ||
                typeof entry.vehicleType !== "string" ||
                typeof entry.vehicleNumber !== "string"
        )
    ) {
        throw new Error("Saved vehicle entries have an invalid format.");
    }

    return entries;
}

function formatEntryTime(value) {
    const date = new Date(value);
    return Number.isNaN(date.getTime()) ? "Unknown" : date.toLocaleString();
}

function VehicleExit() {
    const [initialStorage] = useState(() => {
        try {
            return { entries: readVehicleEntries(), error: "" };
        } catch (loadError) {
            console.error("Failed to read vehicle entries:", loadError);
            return {
                entries: [],
                error: "Could not load vehicle entries from this browser.",
            };
        }
    });
    const [entries, setEntries] = useState(initialStorage.entries);
    const [search, setSearch] = useState("");
    const [error, setError] = useState(initialStorage.error);

    const handleVehicleExit = (entryIndex) => {
        try {
            const currentEntries = readVehicleEntries();
            const entry = currentEntries[entryIndex];

            if (!entry || entry.status !== "Parked") {
                setEntries(currentEntries);
                toast.error("This vehicle is no longer marked as parked.");
                return;
            }

            currentEntries[entryIndex] = {
                ...entry,
                status: "Exited",
                exitTime: new Date().toISOString(),
            };

            localStorage.setItem(
                VEHICLE_ENTRIES_KEY,
                JSON.stringify(currentEntries)
            );
            setEntries(currentEntries);
            setError("");
            toast.success(`${entry.vehicleNumber} marked as exited.`);
        } catch (saveError) {
            console.error("Failed to save vehicle exit:", saveError);
            setError("Could not save the vehicle exit. Please try again.");
            toast.error("Could not save the vehicle exit.");
        }
    };

    const normalizedSearch = search.trim().toUpperCase();
    const parkedVehicles = entries
        .map((entry, index) => ({ ...entry, entryIndex: index }))
        .filter(
            (entry) =>
                entry.status === "Parked" &&
                entry.vehicleNumber.toUpperCase().includes(normalizedSearch)
        );

    return (
        <div className="gateflow-shell">
            <Sidebar />
            <main className="gateflow-main vehicle-exit-page">
                <Toaster position="top-center" />
                <header className="vehicle-exit-header">
                    <div className="page-placeholder__eyebrow">Manage departures</div>
                    <h1>Vehicle exit</h1>
                    <p>Find a parked vehicle and record its exit.</p>
                </header>

                <section className="vehicle-exit-panel" aria-label="Parked vehicles">
                    <div className="vehicle-exit-panel__heading">
                        <div>
                            <h2>Currently parked</h2>
                            <p>{parkedVehicles.length} vehicles on site</p>
                        </div>
                        <label className="vehicle-exit-search">
                            <Search size={17} aria-hidden="true" />
                            <span className="sr-only">Search by vehicle number</span>
                            <input
                                type="search"
                                placeholder="Search number plate"
                                value={search}
                                onChange={(event) => setSearch(event.target.value)}
                            />
                        </label>
                    </div>

                    {error && (
                        <p className="vehicle-exit-error" role="alert">
                            {error}
                        </p>
                    )}

                    {parkedVehicles.length > 0 ? (
                        <div className="vehicle-exit-table-wrap">
                            <table className="vehicle-exit-table">
                                <thead>
                                    <tr>
                                        <th scope="col">Vehicle</th>
                                        <th scope="col">Number plate</th>
                                        <th scope="col">Entry time</th>
                                        <th scope="col">Action</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {parkedVehicles.map((entry) => {
                                        const VehicleIcon =
                                            entry.vehicleType === "Bike" ? Bike : CarFront;

                                        return (
                                            <tr key={`${entry.vehicleNumber}-${entry.entryTime}-${entry.entryIndex}`}>
                                                <td>
                                                    <span className="vehicle-exit-type">
                                                        <VehicleIcon size={18} aria-hidden="true" />
                                                        {entry.vehicleType}
                                                    </span>
                                                </td>
                                                <td className="vehicle-exit-plate">
                                                    {entry.vehicleNumber}
                                                </td>
                                                <td>{formatEntryTime(entry.entryTime)}</td>
                                                <td>
                                                    <button
                                                        className="vehicle-exit-action"
                                                        type="button"
                                                        onClick={() => handleVehicleExit(entry.entryIndex)}
                                                    >
                                                        <LogOut size={15} aria-hidden="true" />
                                                        Mark exit
                                                    </button>
                                                </td>
                                            </tr>
                                        );
                                    })}
                                </tbody>
                            </table>
                        </div>
                    ) : (
                        <div className="vehicle-exit-empty">
                            <CarFront size={25} aria-hidden="true" />
                            <strong>
                                {normalizedSearch
                                    ? "No matching parked vehicles"
                                    : "No parked vehicles"}
                            </strong>
                            <span>
                                {normalizedSearch
                                    ? "Try a different number plate."
                                    : "Vehicles added through Vehicle Entry will appear here."}
                            </span>
                        </div>
                    )}
                </section>
            </main>
        </div>
    );
}

export default VehicleExit;
