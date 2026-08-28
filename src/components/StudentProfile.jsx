import { useState } from "react";

function StudentProfile() {
  const [name, setName] = useState("");
  const [course, setCourse] = useState("B.Pharm");
  const [semester, setSemester] = useState("1st Semester");
  const [goal, setGoal] = useState("Exam Preparation");
  const [saved, setSaved] = useState(false);

  const saveProfile = () => {
    setSaved(true);

    setTimeout(() => {
      setSaved(false);
    }, 2500);
  };

  return (
    <section className="student-profile">

      <div className="student-profile-header">
        <div>
          <span>PERSONALIZED LEARNING</span>
          <h2>👤 Student Profile</h2>
          <p>
            Create your learning profile to personalize your
            PharmaPulse experience.
          </p>
        </div>

        <div className="profile-avatar">
          {name ? name.charAt(0).toUpperCase() : "👤"}
        </div>
      </div>

      <div className="profile-form">

        <div className="profile-field">
          <label>Student Name</label>

          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter your name"
          />
        </div>

        <div className="profile-field">
          <label>Course</label>

          <select
            value={course}
            onChange={(e) => setCourse(e.target.value)}
          >
            <option>B.Pharm</option>
            <option>D.Pharm</option>
            <option>M.Pharm</option>
            <option>Pharm.D</option>
            <option>Other</option>
          </select>
        </div>

        <div className="profile-field">
          <label>Semester</label>

          <select
            value={semester}
            onChange={(e) => setSemester(e.target.value)}
          >
            <option>1st Semester</option>
            <option>2nd Semester</option>
            <option>3rd Semester</option>
            <option>4th Semester</option>
            <option>5th Semester</option>
            <option>6th Semester</option>
            <option>7th Semester</option>
            <option>8th Semester</option>
          </select>
        </div>

        <div className="profile-field">
          <label>Study Goal</label>

          <select
            value={goal}
            onChange={(e) => setGoal(e.target.value)}
          >
            <option>Exam Preparation</option>
            <option>Daily Study</option>
            <option>Pharmacology</option>
            <option>Pharmaceutics</option>
            <option>Pharmacognosy</option>
            <option>Pharmaceutical Jurisprudence</option>
          </select>
        </div>

      </div>

      <div className="profile-preview">

        <div>
          <small>YOUR PROFILE</small>

          <h3>
            {name || "Your Name"}
          </h3>

          <p>
            {course} • {semester}
          </p>

          <span>
            🎯 {goal}
          </span>
        </div>

        <button onClick={saveProfile}>
          {saved ? "✓ Profile Saved" : "Save Profile →"}
        </button>

      </div>

    </section>
  );
}

export default StudentProfile;