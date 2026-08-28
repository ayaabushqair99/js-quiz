function ResultScreen({ score, total, onRestart }) {
  const percentage = Math.round((score / total) * 100);

  return (
    <div style={{ textAlign: "center" }}>
      <h3>Quiz finished</h3>
      <p style={{ fontSize: "24px" }}>
        Your score: <strong>{score}</strong> out of <strong>{total}</strong> (
        {percentage}%)
      </p>
      <button
        className="btn"
        onClick={onRestart}
        style={{ padding: "10px 20px" }}
      >
        Restart quiz
      </button>
    </div>
  );
}

export default ResultScreen;
