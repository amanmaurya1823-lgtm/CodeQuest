import { useEffect, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import {
  ArrowLeft,
  ArrowRight,
  CheckCircle,
  CheckCircle2,
  Code2,
  RotateCcw,
  Trophy,
} from "lucide-react";

import API from "../services/api";
import "../gamePage.css";

function GamePage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [quiz, setQuiz] = useState(null);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [answers, setAnswers] = useState([]);

  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [courseProgress, setCourseProgress] = useState(null);
  const [course, setCourse] = useState(null);

  const [savingResult, setSavingResult] = useState(false);
  const [resultSaved, setResultSaved] = useState(false);
  const [saveError, setSaveError] = useState("");
  const [saveMessage, setSaveMessage] = useState("");
  // Prevent duplicate result requests
  const resultSaveStarted = useRef(false);

  // ==============================
  // FETCH QUIZ
  // ==============================
  useEffect(() => {
    const fetchQuiz = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await API.get(`/quizzes/concept/${id}`);

        if (!response.data?.quiz) {
          throw new Error("Quiz data not found");
        }

        setQuiz(response.data.quiz);

        console.log("✅ Quiz found:", response.data.quiz.title);
      } catch (err) {
        console.error("❌ Quiz error:", err);

        setError(
          err.response?.data?.message ||
          err.message ||
          "Failed to load quiz."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchQuiz();
  }, [id]);

  // ==============================
  // SELECT ANSWER
  // ==============================
  const handleAnswer = (index) => {
    setSelectedAnswer(index);
  };

  // ==============================
  // SAVE RESULT
  // ==============================
  const saveResult = async (finalScore, finalAnswers) => {
    // Prevent duplicate requests
    if (resultSaveStarted.current) {
      return;
    }

    resultSaveStarted.current = true;

    try {
      setSavingResult(true);
      setResultSaved(false);
      setSaveError("");

      const totalPoints =
        quiz.totalPoints ||
        quiz.questions.reduce(
          (total, question) => total + (question.points || 0),
          0
        );

      const percentage =
        totalPoints > 0
          ? Math.round((finalScore / totalPoints) * 100)
          : 0;

      console.log("📤 Saving result...");
      console.log({
        conceptId: id,
        quizId: quiz._id,
        score: finalScore,
        totalPoints,
        percentage,
        answers: finalAnswers,
      });

      const response = await API.post("/results", {
        conceptId: id,
        quizId: quiz._id,
        score: finalScore,
        totalPoints,
        percentage,
        answers: finalAnswers,
      });
      setResultSaved(true);
      setSaveMessage(
        response.data.message || "Result saved successfully."
      );
      console.log("✅ Result saved:", response.data);

      setResultSaved(true);
      setSavingResult(false);
    } catch (err) {
      console.error(
        "❌ Save result error:",
        err.response?.data || err.message
      );

      setSavingResult(false);

      setSaveError(
        err.response?.data?.message ||
        "Could not save your result."
      );

      // Allow retry if saving failed
      resultSaveStarted.current = false;
    }
  };

  // ==============================
  // NEXT / SUBMIT
  // ==============================
  const handleNext = () => {
    if (selectedAnswer === null) {
      return;
    }

    const newAnswers = [...answers];

    newAnswers[currentQuestion] = selectedAnswer;

    setAnswers(newAnswers);

    // More questions remain
    if (currentQuestion < quiz.questions.length - 1) {
      setCurrentQuestion((prev) => prev + 1);
      setSelectedAnswer(null);

      return;
    }

    // ==============================
    // FINAL QUESTION
    // ==============================

    let finalScore = 0;

    quiz.questions.forEach((question, index) => {
      if (newAnswers[index] === question.correctAnswer) {
        finalScore += question.points || 0;
      }
    });

    console.log("🎯 Final score:", finalScore);

    setScore(finalScore);
    setShowResult(true);

    // Save immediately
    saveResult(finalScore, newAnswers);
  };

  // ==============================
  // RESTART QUIZ
  // ==============================
  const restartQuiz = () => {
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setAnswers([]);
    setScore(0);

    setShowResult(false);

    setSavingResult(false);
    setResultSaved(false);
    setSaveError("");

    // Allow result saving again
    resultSaveStarted.current = false;
  };

  // ==============================
  // LOADING
  // ==============================
  if (loading) {
    return (
      <div className="game-loading">
        Loading game...
      </div>
    );
  }

  // ==============================
  // ERROR
  // ==============================
  if (error || !quiz) {
    return (
      <div className="game-error">
        <h2>{error || "Quiz not found"}</h2>

        <button onClick={() => navigate(-1)}>
          Back
        </button>
      </div>
    );
  }

  // ==============================
  // RESULT PAGE
  // ==============================
  if (showResult) {
    const totalPoints =
      quiz.totalPoints ||
      quiz.questions.reduce(
        (total, question) => total + (question.points || 0),
        0
      );

    const percentage =
      totalPoints > 0
        ? Math.round((score / totalPoints) * 100)
        : 0;

    return (
      <div className="game-page">

        <header className="game-header">
          <button
            className="game-back-button"
            onClick={() => navigate(-1)}
          >
            <ArrowLeft size={20} />
            Back to Lesson
          </button>

          <div className="game-brand">
            <Code2 size={26} />
            <span>CodeQuest</span>
          </div>
        </header>

        <main className="result-container">

          <div className="result-card">

            <div className="result-icon">
              <Trophy size={45} />
            </div>

            <h1>Quiz Completed!</h1>

            <p className="result-subtitle">
              You have completed the {quiz.title}.
            </p>

            <div className="score-circle">
              <strong>{score}</strong>
              <span>/ {totalPoints}</span>
            </div>

            <h2>{percentage}% Score</h2>

            <p className="result-message">
              {percentage >= 80
                ? "Excellent work! Keep learning."
                : percentage >= 50
                  ? "Good effort! Practice more to improve."
                  : "Keep practicing. You can do better!"}
            </p>

            {/* ==============================
                SAVE STATUS
            ============================== */}

            {savingResult && (
              <p
                style={{
                  color: "#64748b",
                  marginBottom: "20px",
                }}
              >
                Saving your result...
              </p>
            )}

            {resultSaved && (
              <>
                <div className="result-saved">
                  <CheckCircle size={18} />
                  Result saved successfully!
                </div>

                {saveMessage && (
                  <div className="save-result-message">
                    {saveMessage}
                  </div>
                )}
              </>
            )}

            {saveError && (
              <div
                style={{
                  marginBottom: "20px",
                }}
              >
                <p
                  style={{
                    color: "#dc2626",
                    marginBottom: "10px",
                  }}
                >
                  {saveError}
                </p>

                <button
                  onClick={() => {
                    resultSaveStarted.current = false;

                    saveResult(score, answers);
                  }}
                  style={{
                    padding: "8px 16px",
                    border: "none",
                    borderRadius: "6px",
                    cursor: "pointer",
                    background: "#2563eb",
                    color: "white",
                  }}
                >
                  Retry Save
                </button>
              </div>
            )}

            <div className="result-actions">

              <button
                className="restart-button"
                onClick={restartQuiz}
              >
                <RotateCcw size={18} />
                Try Again
              </button>

              <button
                className="continue-button"
                onClick={() => navigate(-1)}
              >
                Back to Lesson
                <ArrowRight size={18} />
              </button>

            </div>

          </div>

        </main>

      </div>
    );
  }

  // ==============================
  // CURRENT QUESTION
  // ==============================

  const question = quiz.questions[currentQuestion];

  const progress = Math.round(
    ((currentQuestion + 1) / quiz.questions.length) * 100
  );

  return (
    <div className="game-page">

      <header className="game-header">

        <button
          className="game-back-button"
          onClick={() => navigate(-1)}
        >
          <ArrowLeft size={20} />
          Back to Lesson
        </button>

        <div className="game-brand">
          <Code2 size={26} />
          <span>CodeQuest</span>
        </div>

      </header>

      <main className="game-container">

        <div className="game-top">

          <div>
            <span className="game-label">
              CODING CHALLENGE
            </span>

            <h1>{quiz.title}</h1>
          </div>

          <div className="game-points">
            <Trophy size={20} />
            {question.points} Points
          </div>

        </div>

        <div className="game-progress">

          <div className="progress-info">

            <span>
              Question {currentQuestion + 1} of{" "}
              {quiz.questions.length}
            </span>

            <span>{progress}%</span>

          </div>

          <div className="progress-bar">

            <div
              style={{
                width: `${progress}%`,
              }}
            />

          </div>

        </div>

        <div className="question-card">

          <div className="question-number">
            Question {currentQuestion + 1}
          </div>

          <h2>{question.question}</h2>

          <div className="options-list">

            {question.options.map((option, index) => (

              <button
                key={index}
                className={`option-button ${selectedAnswer === index
                  ? "selected"
                  : ""
                  }`}
                onClick={() => handleAnswer(index)}
              >

                <span className="option-letter">
                  {String.fromCharCode(65 + index)}
                </span>

                <span>{option}</span>

                {selectedAnswer === index && (
                  <CheckCircle2 size={20} />
                )}

              </button>

            ))}

          </div>

          <div className="question-footer">

            <span>
              Select one answer to continue
            </span>

            <button
              className="next-button"
              onClick={handleNext}
              disabled={selectedAnswer === null}
            >

              {currentQuestion ===
                quiz.questions.length - 1
                ? "Submit Quiz"
                : "Next Question"}

              <ArrowRight size={18} />

            </button>

          </div>

        </div>

      </main>

    </div>
  );
}

export default GamePage;