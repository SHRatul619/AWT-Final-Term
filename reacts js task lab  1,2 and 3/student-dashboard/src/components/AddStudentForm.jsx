import { useState, useEffect, useContext } from "react";
import { StudentContext } from "../context/StudentContext";

function AddStudentForm() {
  const { students, addStudent } = useContext(StudentContext);

  const [name, setName] = useState("");
  const [id, setId] = useState("");
  const [major, setMajor] = useState("");
  const [gpa, setGpa] = useState("");
  const [courses, setCourses] = useState("");
  const [errors, setErrors] = useState({});
  const [showSuccess, setShowSuccess] = useState(false);

  useEffect(() => {
    if (!showSuccess) return;
    const timer = setTimeout(() => {
      setShowSuccess(false);
    }, 3000);
    return () => clearTimeout(timer);
  }, [showSuccess]);

  function validateForm() {
    const newErrors = {};

    if (!name.trim()) {
      newErrors.name = "Full name is required.";
    }

    if (!id.trim()) {
      newErrors.id = "Student ID is required.";
    } else if (!/^\d+$/.test(id.trim())) {
      newErrors.id = "Student ID must be numeric.";
    } else if (students.some((s) => String(s.id) === id.trim())) {
      newErrors.id = "Student ID already exists.";
    }

    if (!major.trim()) {
      newErrors.major = "Major is required.";
    }

    const gpaValue = Number(gpa);
    if (gpa.trim() === "" || Number.isNaN(gpaValue) || gpaValue < 0 || gpaValue > 4) {
      newErrors.gpa = "GPA must be a number between 0 and 4.0.";
    }

    return newErrors;
  }

  function handleSubmit(e) {
    e.preventDefault();
    const validationErrors = validateForm();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const parts = name.trim().split(" ").filter((p) => p !== "");
    const avatar =
      parts.length >= 2
        ? (parts[0][0] + parts[1][0]).toUpperCase()
        : parts[0].slice(0, 2).toUpperCase();

    const courseList = courses
      .split(",")
      .map((c) => c.trim())
      .filter((c) => c !== "");

    addStudent({
      id: id.trim(),
      name: name.trim(),
      avatar,
      major: major.trim(),
      gpa: Number(gpa),
      credits: courseList.length * 3,
      courses: courseList,
    });

    setName("");
    setId("");
    setMajor("");
    setGpa("");
    setCourses("");
    setErrors({});
    setShowSuccess(true);
  }

  return (
    <section id="add-student" className="form-box">
      <h2>Add New Student</h2>

      {showSuccess && (
        <div className="success-msg">Student added successfully!</div>
      )}

      <form onSubmit={handleSubmit} noValidate>
        <div className="form-grid">
          <div className="form-group">
            <label htmlFor="name">Full Name</label>
            <input
              id="name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            {errors.name && <p className="error-msg">{errors.name}</p>}
          </div>

          <div className="form-group">
            <label htmlFor="studentId">Student ID</label>
            <input
              id="studentId"
              type="text"
              value={id}
              onChange={(e) => setId(e.target.value)}
            />
            {errors.id && <p className="error-msg">{errors.id}</p>}
          </div>

          <div className="form-group">
            <label htmlFor="major">Major</label>
            <input
              id="major"
              type="text"
              value={major}
              onChange={(e) => setMajor(e.target.value)}
            />
            {errors.major && <p className="error-msg">{errors.major}</p>}
          </div>

          <div className="form-group">
            <label htmlFor="gpa">GPA (0 - 4.0)</label>
            <input
              id="gpa"
              type="number"
              step="0.01"
              value={gpa}
              onChange={(e) => setGpa(e.target.value)}
            />
            {errors.gpa && <p className="error-msg">{errors.gpa}</p>}
          </div>

          <div className="form-group full-width">
            <label htmlFor="courses">Courses (comma-separated)</label>
            <input
              id="courses"
              type="text"
              placeholder="Web Tech, Algorithms, DBMS"
              value={courses}
              onChange={(e) => setCourses(e.target.value)}
            />
          </div>
        </div>

        <button type="submit" className="submit-btn">
          Add Student
        </button>
      </form>
    </section>
  );
}

export default AddStudentForm;
