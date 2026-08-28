import { useState, useEffect } from "react";
import { questions } from "./data/questions";
import StartScreen from "./components/StartScreen";
import QuizScreen from "./components/QuizScreen";
import ResultScreen from "./components/ResultScreen";
import TeacherDashboard from "./components/TeacherDashboard";
import TeacherAuthModal from "./components/TeacherAuthModal";
import "./App.css";

function App() {
  const [currentScreen, setCurrentScreen] = useState("start");
  const [studentInfo, setStudentInfo] = useState({ name: "", id: "" });
  const [, setUserAnswers] = useState({});
  const [score, setScore] = useState(0);

  // حالة حماية شاشة المدرس
  const [isTeacherAuthenticated, setIsTeacherAuthenticated] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);

  const [allSubmissions, setAllSubmissions] = useState(() => {
    const saved = localStorage.getItem("quiz_submissions");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("quiz_submissions", JSON.stringify(allSubmissions));
  }, [allSubmissions]);

  const handleTeacherAccess = () => {
    if (isTeacherAuthenticated) {
      setCurrentScreen("teacher");
    } else {
      setShowAuthModal(true);
    }
  };

  const handleStartQuiz = (info) => {
    setStudentInfo(info);
    setUserAnswers({});
    setCurrentScreen("quiz");
  };

  const handleFinishQuiz = (finalAnswers) => {
    let calculatedScore = 0;
    questions.forEach((q, index) => {
      if (finalAnswers[index] === q.correctAnswer) {
        calculatedScore += 1;
      }
    });

    setScore(calculatedScore);
    setUserAnswers(finalAnswers);

    const newSubmission = {
      id: Date.now(),
      studentName: studentInfo.name,
      studentId: studentInfo.id,
      score: calculatedScore,
      total: questions.length,
      answers: finalAnswers,
      date: new Date().toLocaleString("ar-EG"),
    };

    setAllSubmissions((prev) => [...prev, newSubmission]);
    setCurrentScreen("result");
  };

  return (
    <div className="div">
      <div className="frame">
        {currentScreen !== "result" && (
          <h2
            style={{ textAlign: "center", marginBottom: "24px", color: "#333" }}
          >
            JavaScript quiz
          </h2>
        )}

        <div style={{ marginBottom: "20px" }}>
          {currentScreen === "start" && (
            <StartScreen onStart={handleStartQuiz} />
          )}
          {currentScreen === "quiz" && (
            <QuizScreen questions={questions} onFinish={handleFinishQuiz} />
          )}
          {currentScreen === "result" && (
            <ResultScreen
              score={score}
              total={questions.length}
              onRestart={() => setCurrentScreen("start")}
            />
          )}
          {currentScreen === "teacher" && isTeacherAuthenticated && (
            <TeacherDashboard
              submissions={allSubmissions}
              questions={questions}
              onBack={() => setCurrentScreen("start")}
            />
          )}
        </div>

        {currentScreen === "start" && (
          <div style={{ display: "flex", justifyContent: "flex-start" }}>
            <button className="teacherBtn" onClick={handleTeacherAccess}>
              Teacher's dashboard 🔒
            </button>
          </div>
        )}
      </div>

      {showAuthModal && (
        <TeacherAuthModal
          onAuthenticate={() => {
            setIsTeacherAuthenticated(true);
            setShowAuthModal(false);
            setCurrentScreen("teacher");
          }}
          onCancel={() => setShowAuthModal(false)}
        />
      )}

      <footer className="footer">
        <p style={{ margin: 0 }}>
          All rights reserved &copy; آية أبوشقير {new Date().getFullYear()}
        </p>
      </footer>
    </div>
  );
}

export default App;
