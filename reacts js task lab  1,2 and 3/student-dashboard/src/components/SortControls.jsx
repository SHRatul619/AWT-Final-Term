import { useContext } from "react";
import { StudentContext } from "../context/StudentContext";

function SortControls() {
  const { sortBy, setSortBy } = useContext(StudentContext);

  return (
    <div className="sort-controls">
      <button
        className={`sort-btn ${sortBy === "default" ? "active" : ""}`}
        onClick={() => setSortBy("default")}
      >
        Default
      </button>
      <button
        className={`sort-btn ${sortBy === "name" ? "active" : ""}`}
        onClick={() => setSortBy("name")}
      >
        Name (A-Z)
      </button>
      <button
        className={`sort-btn ${sortBy === "gpa" ? "active" : ""}`}
        onClick={() => setSortBy("gpa")}
      >
        GPA (High-Low)
      </button>
    </div>
  );
}

export default SortControls;
