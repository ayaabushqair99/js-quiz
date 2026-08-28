import React, { useState, useEffect } from "react";

function QuizScreen({ questions, onFinish }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [timeLeft, setTimeLeft] = useState(60); 

  useEffect(() => {
    if (timeLeft === 0) {
      onFinish(selectedAnswers);
      return;
    }
    const timer = setInterval(() => setTimeLeft((prev) => prev - 1), 1000);
    return () => clearInterval(timer);
  }, [timeLeft, onFinish, selectedAnswers]);

  const currentQ = questions[currentIndex];

  const handleSelectOption = (optionIndex) => {
    setSelectedAnswers({
      ...selectedAnswers,
      [currentIndex]: optionIndex,
    });
  };

  return (
    <div>
      <div className="timeCount">
        <span> Time remaining: {timeLeft} Second</span>
        <span>
          Question {currentIndex + 1} of {questions.length}
        </span>
      </div>

      <h4 style={{ margin: "20px 0" }}>{currentQ.question}</h4>

      <div>
        {currentQ.options.map((opt, i) => (
          <label
            className="options"
            key={i}
            style={{
              backgroundColor:
                selectedAnswers[currentIndex] === i ? "#e0f7fa" : "#fff",
            }}
          >
            <input
              type="radio"
              name={`q-${currentIndex}`}
              checked={selectedAnswers[currentIndex] === i}
              onChange={() => handleSelectOption(i)}
            />{" "}
            {opt}
          </label>
        ))}
      </div>

      <div className="backNextSubmit">
        <button
          disabled={currentIndex === 0}
          onClick={() => setCurrentIndex(currentIndex - 1)}
        >
          Back
        </button>

        {currentIndex < questions.length - 1 ? (
          <button onClick={() => setCurrentIndex(currentIndex + 1)}>
            Next
          </button>
        ) : (
          <button className="btn" onClick={() => onFinish(selectedAnswers)}>
            Submit all and finish
          </button>
        )}
      </div>
    </div>
  );
}

export default QuizScreen;
