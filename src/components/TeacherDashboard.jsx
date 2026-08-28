import { useState } from "react";

function TeacherDashboard({ submissions, questions, onBack }) {
  const [selectedStudent, setSelectedStudent] = useState(null);

  return (
    <div className="teacherDashboard">
      <button className="btn" onClick={onBack} style={{ marginBottom: "15px" }}>
        Return to the quiz
      </button>
      <h3>Teacher's dashboard - Student results</h3>

      {submissions.length === 0 ? (
        <p>No answers have been provided yet.</p>
      ) : (
        <div style={{ width: "100%", overflowX: "auto" }}>
          <table className="table" border="1" cellPadding="8">
            <thead>
              <tr style={{ backgroundColor: "#f8f9fa" }}>
                <th>Student name</th>
                <th>University ID number</th>
                <th>The result</th>
                <th>The Date</th>
                <th>The Details</th>
              </tr>
            </thead>
            <tbody>
              {submissions.map((sub) => (
                <tr key={sub.id}>
                  <td>{sub.studentName}</td>
                  <td>{sub.studentId}</td>
                  <td style={{ textAlign: "center" }}>
                    {sub.score} / {sub.total}
                  </td>

                  <td style={{ whiteSpace: "nowrap", fontSize: "12px" }}>
                    {sub.date}
                  </td>
                  <td style={{ textAlign: "center" }}>
                    <button
                      onClick={() => setSelectedStudent(sub)}
                      style={{ padding: "4px 8px" }}
                    >
                      View answers
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {selectedStudent && (
        <div className="selectedStudent">
          <h4> Student Answer Details: {selectedStudent.studentName}</h4>
          {questions.map((q, idx) => {
            const studentAns = selectedStudent.answers[idx];
            const isCorrect = studentAns === q.correctAnswer;
            return (
              <div
                className="selectedStudentChild"
                key={q.id}
                style={{
                  backgroundColor: isCorrect ? "#e8f5e9" : "#ffebee",
                }}
              >
                <p style={{ margin: "0 0 5px 0" }}>
                  <strong>
                    Q{idx + 1}: {q.question}
                  </strong>
                </p>
                <p style={{ margin: "2px 0" }}>
                  Student's answer:{" "}
                  {studentAns !== undefined ? q.options[studentAns] : "_ _ _"}
                </p>
                <p style={{ margin: "2px 0" }}>
                  The right answer: {q.options[q.correctAnswer]}
                </p>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default TeacherDashboard;
