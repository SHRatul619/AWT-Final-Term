import { useContext } from "react";
import PropTypes from "prop-types";
import { StudentContext } from "../context/StudentContext";
import CourseTag from "./CourseTag";
import StatBadge from "./StatBadge";

const tagColors = ["#dbeafe", "#dcfce7", "#fef3c7", "#fce7f3"];

function StudentCard({ name, id, avatar, gpa, major, credits, courses }) {
  const { favoriteIds, toggleFavorite, removeStudent } =
    useContext(StudentContext);

  const isFav = favoriteIds.includes(id);

  return (
    <div className="student-card">
      <div className="card-top">
        <div className="avatar">{avatar}</div>
        <div>
          <h3>{name}</h3>
          <p className="muted">
            ID: {id} | {major}
          </p>
        </div>
      </div>

      <div className="stats-row">
        <StatBadge label="GPA" value={Number(gpa).toFixed(2)} />
        <StatBadge label="Credits" value={credits} />
      </div>

      <div className="tags-row">
        {courses.map((course, index) => (
          <CourseTag
            key={course}
            courseName={course}
            color={tagColors[index % tagColors.length]}
          />
        ))}
      </div>

      <div className="card-actions">
        <button
          className={`fav-btn ${isFav ? "fav-active" : ""}`}
          onClick={() => toggleFavorite(id)}
        >
          {isFav ? "♥ Favorited" : "♡ Favorite"}
        </button>
        <button className="remove-btn" onClick={() => removeStudent(id)}>
          Remove
        </button>
      </div>
    </div>
  );
}

StudentCard.propTypes = {
  name: PropTypes.string.isRequired,
  id: PropTypes.string.isRequired,
  avatar: PropTypes.string.isRequired,
  gpa: PropTypes.number.isRequired,
  major: PropTypes.string.isRequired,
  credits: PropTypes.number.isRequired,
  courses: PropTypes.arrayOf(PropTypes.string).isRequired,
};

export default StudentCard;
