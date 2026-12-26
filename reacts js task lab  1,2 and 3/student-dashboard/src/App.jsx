import { useEffect, useContext } from "react";
import { StudentContext } from "./context/StudentContext";
import DashboardHeader from "./components/DashboardHeader";
import StudentCard from "./components/StudentCard";
import StatBadge from "./components/StatBadge";
import SearchBar from "./components/SearchBar";
import SortControls from "./components/SortControls";
import AddStudentForm from "./components/AddStudentForm";
import "./App.css";

function App() {
  const { visibleStudents, loading } = useContext(StudentContext);

  useEffect(() => {
    if (loading) {
      document.title = "Dashboard - Loading...";
    } else {
      document.title = `Dashboard - ${visibleStudents.length} Students`;
    }
  }, [visibleStudents.length, loading]);

  const avgGpa =
    visibleStudents.length > 0
      ? (
          visibleStudents.reduce((sum, s) => sum + s.gpa, 0) /
          visibleStudents.length
        ).toFixed(2)
      : "0.00";

  return (
    <div id="dashboard" className="app-container">
      <DashboardHeader
        title="Student Dashboard"
        tagline="Manage enrolled students and academic progress"
      />

      <main className="main-content">
        <div className="controls-bar">
          <SearchBar />
          <SortControls />
        </div>

        <div className="summary-bar">
          <StatBadge label="Shown Students" value={visibleStudents.length} />
          <StatBadge label="Average GPA" value={avgGpa} />
        </div>

        {loading ? (
          <div className="loading-box">
            <div className="spinner"></div>
            <p>Loading students...</p>
          </div>
        ) : visibleStudents.length === 0 ? (
          <p className="muted">No students found.</p>
        ) : (
          <section id="students" className="cards-grid">
            {visibleStudents.map((student) => (
              <StudentCard
                key={student.id}
                id={student.id}
                name={student.name}
                avatar={student.avatar}
                major={student.major}
                gpa={student.gpa}
                credits={student.credits}
                courses={student.courses}
              />
            ))}
          </section>
        )}

        <AddStudentForm />
      </main>
    </div>
  );
}

export default App;
