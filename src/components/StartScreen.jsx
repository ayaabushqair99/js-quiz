import { useState } from "react";

function StartScreen({ onStart }) {
  const [name, setName] = useState("");
  const [studentId, setStudentId] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (name.trim() && studentId.trim()) {
      onStart({ name, id: studentId });
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h3>The input required to access the quiz:</h3>
      <div style={{ marginBottom: "10px" }}>
        <label> Student name: </label>
        <input
          className="input"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
      </div>
      <div style={{ marginBottom: "15px" }}>
        <label> University ID number: </label>
        <input
          className="input"
          type="text"
          value={studentId}
          onChange={(e) => setStudentId(e.target.value)}
          required
        />
      </div>
      <button className="btn" type="submit" style={{ padding: "10px 20px" }}>
        Start
      </button>
    </form>
  );
}

export default StartScreen;
