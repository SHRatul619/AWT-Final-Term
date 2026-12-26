import { createContext, useState, useEffect } from "react";
import PropTypes from "prop-types";
import { studentsData } from "../data/students";

export const StudentContext = createContext();

export function StudentProvider({ children }) {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("default");
  const [favoriteIds, setFavoriteIds] = useState([]);

  useEffect(() => {
    const saved = localStorage.getItem("students");
    if (saved !== null) {
      setStudents(JSON.parse(saved));
      setLoading(false);
      return;
    }

    const timer = setTimeout(() => {
      setStudents(studentsData);
      setLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  // only save after loading finishes so we don't overwrite saved data with []
  useEffect(() => {
    if (!loading) {
      localStorage.setItem("students", JSON.stringify(students));
    }
  }, [students, loading]);

  function toggleFavorite(id) {
    if (favoriteIds.includes(id)) {
      setFavoriteIds(favoriteIds.filter((item) => item !== id));
    } else {
      setFavoriteIds([...favoriteIds, id]);
    }
  }

  function addStudent(newStudent) {
    setStudents([...students, newStudent]);
  }

  function removeStudent(id) {
    setStudents(students.filter((s) => s.id !== id));
    setFavoriteIds(favoriteIds.filter((item) => item !== id));
  }

  const filteredStudents = students.filter((s) => {
    const q = searchQuery.toLowerCase();
    return (
      s.name.toLowerCase().includes(q) || s.major.toLowerCase().includes(q)
    );
  });

  const visibleStudents = [...filteredStudents].sort((a, b) => {
    if (sortBy === "name") return a.name.localeCompare(b.name);
    if (sortBy === "gpa") return b.gpa - a.gpa;
    return 0;
  });

  return (
    <StudentContext.Provider
      value={{
        students,
        visibleStudents,
        loading,
        searchQuery,
        setSearchQuery,
        sortBy,
        setSortBy,
        favoriteIds,
        toggleFavorite,
        addStudent,
        removeStudent,
      }}
    >
      {children}
    </StudentContext.Provider>
  );
}

StudentProvider.propTypes = {
  children: PropTypes.node.isRequired,
};
