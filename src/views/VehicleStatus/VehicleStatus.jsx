import { useCallback, useEffect, useState } from "react";
import {
  Activity,
  Bike,
  CarFront,
  Clock3,
  RefreshCw,
  Search,
  Trash2,
} from "lucide-react";
import Sidebar from "../../components/Sidebar/Sidebar.jsx";
import "./VehicleStatus.css";

const VEHICLE_ENTRIES_KEY = "gateflow_vehicle_entries";
const FILTERS = ["All", "Parked", "Exited"];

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

  return entries.map((entry) => ({
    ...entry,
    status: entry.status || "Parked",
  }));
}

function getInitialEntries() {
  try {
    return { entries: readVehicleEntries(), error: "" };
  } catch (error) {
    console.error("Failed to load vehicle status:", error);
    return {
      entries: [],
      error: "Could not load vehicle data from this browser.",
    };
  }
}

function formatDateTime(value) {
  if (!value) return "—";

  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "—" : date.toLocaleString();
}

function VehicleStatus() {
  const [initialData] = useState(getInitialEntries);
  const [entries, setEntries] = useState(initialData.entries);
  const [error, setError] = useState(initialData.error);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [lastRefreshed, setLastRefreshed] = useState(null);

  const refreshEntries = useCallback(() => {
    try {
      setEntries(readVehicleEntries());
      setError("");
      return true;
    } catch (loadError) {
      console.error("Failed to refresh vehicle status:", loadError);
      setError("Could not load vehicle data from this browser.");
      return false;
    }
  }, []);

  const handleRefresh = () => {
    if (refreshEntries()) {
      setLastRefreshed(new Date());
    }
  };

  const handleResetHistory = () => {
    if (entries.length === 0) return;

    const confirmed = window.confirm(
      `Delete all ${entries.length} vehicle records? This cannot be undone.`
    );

    if (!confirmed) return;

    try {
      localStorage.removeItem(VEHICLE_ENTRIES_KEY);
      setEntries([]);
      setSearch("");
      setFilter("All");
      setError("");
      setLastRefreshed(new Date());
    } catch (resetError) {
      console.error("Failed to reset vehicle history:", resetError);
      setError("Could not reset vehicle history. Please try again.");
    }
  };

  useEffect(() => {
    const handleStorageChange = (event) => {
      if (event.key === VEHICLE_ENTRIES_KEY || event.key === null) {
        refreshEntries();
      }
    };

    window.addEventListener("storage", handleStorageChange);
    window.addEventListener("focus", refreshEntries);

    return () => {
      window.removeEventListener("storage", handleStorageChange);
      window.removeEventListener("focus", refreshEntries);
    };
  }, [refreshEntries]);

  const parkedCount = entries.filter((entry) => entry.status === "Parked").length;
  const exitedCount = entries.filter((entry) => entry.status === "Exited").length;
  const normalizedSearch = search.trim().toUpperCase();
  const visibleEntries = entries
    .map((entry, index) => ({ ...entry, recordIndex: index }))
    .filter((entry) => {
      const matchesSearch =
        entry.vehicleNumber.toUpperCase().includes(normalizedSearch) ||
        entry.vehicleType.toUpperCase().includes(normalizedSearch);
      const matchesFilter = filter === "All" || entry.status === filter;

      return matchesSearch && matchesFilter;
    })
    .reverse();

  return (
    <div className="gateflow-shell">
      <Sidebar />
      <main className="gateflow-main vehicle-status-page">
        <header className="vehicle-status-header">
          <div className="page-placeholder__eyebrow">Live parking activity</div>
          <div className="vehicle-status-header__row">
            <div>
              <h1>Vehicle status</h1>
              <p>Track vehicles currently parked and recent departures.</p>
            </div>
            <div className="vehicle-status-header__actions">
              <button
                className="vehicle-status-refresh"
                type="button"
                onClick={handleRefresh}
                aria-label="Refresh vehicle records"
              >
                <RefreshCw size={16} aria-hidden="true" />
                Refresh
              </button>
              <button
                className="vehicle-status-reset"
                type="button"
                onClick={handleResetHistory}
                disabled={entries.length === 0}
              >
                <Trash2 size={16} aria-hidden="true" />
                Reset all history
              </button>
            </div>
          </div>
          <p className="vehicle-status-refresh-feedback" aria-live="polite">
            {lastRefreshed
              ? `Updated at ${lastRefreshed.toLocaleTimeString()}`
              : ""}
          </p>
        </header>

        <section className="vehicle-status-stats" aria-label="Vehicle totals">
          <article className="vehicle-status-stat">
            <span className="vehicle-status-stat__icon is-total">
              <Activity size={19} aria-hidden="true" />
            </span>
            <span className="vehicle-status-stat__copy">
              <span>Total records</span>
              <strong>{entries.length}</strong>
            </span>
          </article>
          <article className="vehicle-status-stat">
            <span className="vehicle-status-stat__icon is-parked">
              <CarFront size={19} aria-hidden="true" />
            </span>
            <span className="vehicle-status-stat__copy">
              <span>Currently parked</span>
              <strong>{parkedCount}</strong>
            </span>
          </article>
          <article className="vehicle-status-stat">
            <span className="vehicle-status-stat__icon is-exited">
              <Clock3 size={19} aria-hidden="true" />
            </span>
            <span className="vehicle-status-stat__copy">
              <span>Exited</span>
              <strong>{exitedCount}</strong>
            </span>
          </article>
        </section>

        <section
          className="vehicle-status-panel"
          aria-label="Vehicle status records"
        >
          <div className="vehicle-status-panel__toolbar">
            <div className="vehicle-status-filters" aria-label="Filter vehicles">
              {FILTERS.map((status) => (
                <button
                  key={status}
                  className={`vehicle-status-filter${filter === status ? " is-active" : ""}`}
                  type="button"
                  aria-pressed={filter === status}
                  onClick={() => setFilter(status)}
                >
                  {status}
                  {status === "Parked" && (
                    <span className="vehicle-status-filter__count">
                      {parkedCount}
                    </span>
                  )}
                </button>
              ))}
            </div>

            <label className="vehicle-status-search">
              <Search size={17} aria-hidden="true" />
              <span className="vehicle-status-sr-only">
                Search by number plate or vehicle type
              </span>
              <input
                type="search"
                placeholder="Search vehicles"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
              />
            </label>
          </div>

          {error && (
            <p className="vehicle-status-error" role="alert">
              {error}
            </p>
          )}

          {visibleEntries.length > 0 ? (
            <div className="vehicle-status-table-wrap">
              <table className="vehicle-status-table">
                <thead>
                  <tr>
                    <th scope="col">Vehicle</th>
                    <th scope="col">Number plate</th>
                    <th scope="col">Entry time</th>
                    <th scope="col">Exit time</th>
                    <th scope="col">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {visibleEntries.map((entry) => {
                    const VehicleIcon =
                      entry.vehicleType === "Bike" ? Bike : CarFront;

                    return (
                      <tr
                        key={`${entry.vehicleNumber}-${entry.entryTime || entry.recordIndex}-${entry.recordIndex}`}
                      >
                        <td>
                          <span className="vehicle-status-type">
                            <VehicleIcon size={18} aria-hidden="true" />
                            {entry.vehicleType}
                          </span>
                        </td>
                        <td className="vehicle-status-plate">
                          {entry.vehicleNumber}
                        </td>
                        <td>{formatDateTime(entry.entryTime)}</td>
                        <td>{formatDateTime(entry.exitTime)}</td>
                        <td>
                          <span
                            className={`vehicle-status-badge ${
                              entry.status === "Parked"
                                ? "is-parked"
                                : "is-exited"
                            }`}
                          >
                            <span />
                            {entry.status}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="vehicle-status-empty">
              <CarFront size={26} aria-hidden="true" />
              <strong>
                {search || filter !== "All"
                  ? "No vehicles match this view"
                  : "No vehicle records yet"}
              </strong>
              <span>
                {search || filter !== "All"
                  ? "Try another search or status filter."
                  : "Vehicle entries will appear here once they are added."}
              </span>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default VehicleStatus;
