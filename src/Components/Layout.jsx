import { NavLink, Outlet } from "react-router-dom";
import styles from "./styles/navbar.module.css"; // Import your CSS module

export default function Layout() {
  const activeStyle = {
    color: "red", // Change this to your desired active color
  };
  return (
    <div className={styles.app}>
      <div className={styles.nav}>
        <nav>
          <ul>
            <li>
              <NavLink
                to="/"
                style={({ isActive }) => (isActive ? activeStyle : null)}
              >
                Tous les taches
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/add"
                style={({ isActive }) => (isActive ? activeStyle : null)}
              >
                Ajouter un tache
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/done"
                style={({ isActive }) => (isActive ? activeStyle : null)}
              >
                Les taches terminés
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/ongoing"
                style={({ isActive }) => (isActive ? activeStyle : null)}
              >
                Les taches non terminés
              </NavLink>
            </li>
          </ul>
        </nav>
      </div>
      <div className={styles.content}>
        <Outlet />
      </div>
    </div>
  );
}
