
import { useEffect, useState } from "react";
import toast, { Toaster } from "react-hot-toast";
import Sidebar from "../../components/Sidebar/Sidebar.jsx";
import "./Home.css";

const VEHICLE_ENTRIES_KEY = "gateflow_vehicle_entries";

function Home() {
  const [vehicle, setVehicle] = useState("");
  const [number, setNumber] = useState("");

  useEffect(() => {
    const handleVehicleShortcut = (e) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;

      const activeElement = document.activeElement;
      if (
        activeElement instanceof HTMLElement &&
        (activeElement.isContentEditable ||
          ["INPUT", "TEXTAREA", "SELECT"].includes(activeElement.tagName))
      ) {
        return;
      }

      if (e.key.toLowerCase() === "c") setVehicle("Car");
      if (e.key.toLowerCase() === "b") setVehicle("Bike");
    };

    window.addEventListener("keydown", handleVehicleShortcut);
    return () => window.removeEventListener("keydown", handleVehicleShortcut);
  }, []);

  const handleEntry = (e) => {
    e.preventDefault();

    if (!vehicle) {
      toast.error("Please select Car or Bike!");
      return;
    }

    const formattedNumber = number.toUpperCase().trim();

    const pattern = /^[A-Z]{2}\s?\d{1,2}\s?[A-Z]{1,3}\s?\d{1,4}$/;

    if (!pattern.test(formattedNumber)) {
      toast.error("Please enter a valid vehicle number!");
      return;
    }

    try {
      const savedEntries = localStorage.getItem(VEHICLE_ENTRIES_KEY);
      const entries = savedEntries ? JSON.parse(savedEntries) : [];

      if (!Array.isArray(entries)) {
        throw new Error("Saved vehicle entries are not a list.");
      }

      entries.push({
        vehicleType: vehicle,
        vehicleNumber: formattedNumber,
        entryTime: new Date().toISOString(),
        status: "Parked",
      });

      localStorage.setItem(VEHICLE_ENTRIES_KEY, JSON.stringify(entries));
    } catch (error) {
      console.error("Failed to save vehicle entry:", error);
      toast.error("Could not save vehicle entry. Please try again.");
      return;
    }

    toast.success(`Vehicle entry successful! ${vehicle}: ${formattedNumber}`);

    setVehicle("");
    setNumber("");
  };

  return (
    <div className="gateflow-shell">
      <Sidebar />
      <main className="gateflow-main vehicle-page">
      <Toaster
        position="top-center"
        toastOptions={{
          style: {
            background: "#1b1717",
            color: "white",
            padding: "10px 20px",
            borderRadius: "8px",
            fontSize: "16px",
          },
        }}
      />

      <div className="vehicle-card">

        <h1 className="vehicle-title">Vehicle Entry</h1>


        {/* Car and Bike Selection */}

        <div className="vehicle-options">

          <button
            type="button"
            className={`vehicle-option ${vehicle === "Car" ? "selected" : ""
              }`}
            onClick={() => setVehicle("Car")}
          >
            <img
              src="https://www.svgrepo.com/show/513282/car.svg"
              alt="Car"
            />

          </button>

          <button
            type="button"
            className={`vehicle-option ${vehicle === "Bike" ? "selected" : ""
              }`}
            onClick={() => setVehicle("Bike")}
          >
            <img
              src="https://www.svgrepo.com/show/160419/motorcycle.svg"
              alt="Bike"

            />

          </button>

        </div>

        {/* Vehicle Number Plate */}

        <form onSubmit={handleEntry}>

          <div className="number-plate">

            <div className="plate-ind">
              <span>IND</span>
            </div>

            <input
              type="text"
              placeholder="MH 12 AB 1234"
              value={number}
              onChange={(e) =>
                setNumber(e.target.value.toUpperCase())
              }
              maxLength={13}
              required
            />

          </div>

          {/* Entry Button */}

          <button type="submit" className="entry-button">

            Submit
          </button>

        </form>

      </div>
      </main>
    </div>
  );
}

export default Home;
