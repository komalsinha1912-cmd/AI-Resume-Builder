import { useState } from "react";

function ResumeForm({ onSubmit }) {
  const [profile, setProfile] = useState("");
  const [job, setJob] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    onSubmit({
      student_profile: profile,
      job_description: job,
    });
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Student Profile</h2>

      <textarea
        rows="10"
        cols="80"
        placeholder="Enter student profile..."
        value={profile}
        onChange={(e) => setProfile(e.target.value)}
      />

      <br /><br />

      <h2>Job Description</h2>

      <textarea
        rows="10"
        cols="80"
        placeholder="Paste Job Description..."
        value={job}
        onChange={(e) => setJob(e.target.value)}
      />

      <br /><br />

      <button type="submit">
        Generate Resume
      </button>
    </form>
  );
}

export default ResumeForm;