import { Link, NavLink } from "react-router-dom";
import {
  Activity,
  CarFront,
  LayoutDashboard,
  LogOut,
} from "lucide-react";
import "./Sidebar.css";

const navigation = [
  { label: "Dashboard", to: "/dashboard", icon: LayoutDashboard },
  { label: "Vehicle entry", to: "/", icon: CarFront },
  { label: "Vehicle exit", to: "/exit", icon: LogOut },
  { label: "Vehicle status", to: "/status", icon: Activity },
];

function Sidebar() {
  return (
    <aside className="gateflow-sidebar" aria-label="Main navigation">
      <Link className="gateflow-brand" to="/" aria-label="GateFlow home">
        <img className="gateflow-brand__mark" src="/favicon.svg" alt="" />
        <span className="gateflow-brand__copy">
          <strong>GateFlow</strong>
          <small>Parking management</small>
        </span>
      </Link>
     
      <nav className="gateflow-nav" aria-label="Workspace">
        {navigation.map(({ label, to, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            end={to === "/"}
            className={({ isActive }) =>
              `gateflow-nav__link${isActive ? " is-active" : ""}`
            }
          >
            <Icon size={19} strokeWidth={1.9} aria-hidden="true" />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}

export default Sidebar;
