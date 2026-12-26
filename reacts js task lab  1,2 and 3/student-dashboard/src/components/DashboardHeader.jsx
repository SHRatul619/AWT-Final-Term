import { useContext } from "react";
import PropTypes from "prop-types";
import { ThemeContext } from "../context/ThemeContext";
import { StudentContext } from "../context/StudentContext";

function DashboardHeader({ title, tagline }) {
  const { theme, toggleTheme } = useContext(ThemeContext);
  const { favoriteIds } = useContext(StudentContext);

  return (
    <header className="dashboard-header">
      <div>
        <h1>{title}</h1>
        <p className="tagline">{tagline}</p>
      </div>
      <nav className="navbar">
        <a href="#dashboard">Dashboard</a>
        <a href="#students">Students</a>
        <a href="#add-student">Add Student</a>
        <span className="fav-count">Favorites: {favoriteIds.length}</span>
        <button className="theme-btn" onClick={toggleTheme}>
          {theme === "light" ? "Dark Mode" : "Light Mode"}
        </button>
      </nav>
    </header>
  );
}

DashboardHeader.propTypes = {
  title: PropTypes.string.isRequired,
  tagline: PropTypes.string.isRequired,
};

export default DashboardHeader;
