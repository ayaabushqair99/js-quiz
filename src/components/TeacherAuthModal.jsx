import React, { useState } from "react";

function TeacherAuthModal({ onAuthenticate, onCancel }) {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  // كلمة المرور المعتمدة (يمكنك تغييرها)
  const CORRECT_PASSWORD = "admin";

  const handleSubmit = (e) => {
    e.preventDefault();
    if (password === CORRECT_PASSWORD) {
      onAuthenticate();
    } else {
      setError("Incorrect password!");
    }
  };

  return (
    <div className="authModal">
      <div className="authModalChild">
        <h3 style={{ marginTop: 0 }}>Teacher login</h3>
        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: "10px" }}>
            <label>Password: </label>
            <input
              className="password"
              type="password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setError("");
              }}
              autoFocus
            />
          </div>
          {error && <p style={{ color: "red", fontSize: "14px" }}>{error}</p>}
          <div className="authModalBtn">
            <button
              className="btn"
              type="submit"
              style={{ padding: "8px 15px" }}
            >
              Login
            </button>
            <button
              type="button"
              onClick={onCancel}
              style={{ padding: "8px 15px" }}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default TeacherAuthModal;
