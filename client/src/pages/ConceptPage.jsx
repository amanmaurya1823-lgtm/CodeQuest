import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Code2,
  Play,
} from "lucide-react";

import API from "../services/api";
import "../conceptPage.css";

function ConceptPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [concept, setConcept] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [courseProgress, setCourseProgress] = useState(null);
  const [isCompleted, setIsCompleted] = useState(false);
  const [allConcepts, setAllConcepts] = useState([]);
  const [unlockedConceptIds, setUnlockedConceptIds] = useState([]);
  useEffect(() => {
    const fetchConcept = async () => {
      try {
        setLoading(true);

        // Get concept
        const response = await API.get(`/concepts/${id}`);

        const conceptData = response.data.concept;

        setConcept(conceptData);

        const conceptsResponse = await API.get(
          `/concepts/course/${conceptData.course}`
        );

        const conceptsList =
          conceptsResponse.data.concepts || [];

        setAllConcepts(conceptsList);

        console.log(
          "All Course Concepts:",
          conceptsList
        );
        // Get course progress
        const progressResponse = await API.get(
          `/results/course/${conceptData.course}`
        );

        const progress = progressResponse.data.progress;

        setCourseProgress(progress);

        const completedIds =
          progress?.completedConceptIds || [];

        const unlockedIds =
          progress?.unlockedConceptIds || [];

        setUnlockedConceptIds(unlockedIds);

        setIsCompleted(
          completedIds.includes(
            conceptData._id.toString()
          )
        );

        console.log(
          "Concept:",
          conceptData.title
        );

        console.log(
          "Course Progress:",
          progress
        );

        console.log(
          "Concept Completed:",
          completedIds.includes(
            conceptData._id.toString()
          )
        );
      } catch (err) {
        console.error("Concept page error:", err);

        setError(
          err.response?.data?.message ||
          "Failed to load concept."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchConcept();
  }, [id]);
  const currentIndex = allConcepts.findIndex(
    (item) =>
      item._id.toString() === concept?._id.toString()
  );

  const previousConcept =
    currentIndex > 0
      ? allConcepts[currentIndex - 1]
      : null;

  const nextConcept =
    currentIndex >= 0 &&
      currentIndex < allConcepts.length - 1
      ? allConcepts[currentIndex + 1]
      : null;
  const isNextUnlocked =
    nextConcept &&
    unlockedConceptIds.includes(
      nextConcept._id.toString()
    );
  console.log("Current Concept:", concept?.title);
  console.log("All Concepts:", allConcepts);
  console.log("Current Index:", currentIndex);
  console.log("Previous:", previousConcept?.title);
  console.log("Next:", nextConcept?.title);
  if (loading) {
    return (
      <div className="concept-loading">
        Loading concept...
      </div>
    );
  }

  if (error || !concept) {
    return (
      <div className="concept-error">
        <h2>{error || "Concept not found"}</h2>

        <button onClick={() => navigate("/dashboard")}>
          Back to Dashboard
        </button>
      </div>
    );
  }

  return (
    <div className="concept-page">

      {/* HEADER */}

      <header className="concept-header">

        <button
          className="back-button"
          onClick={() => navigate(`/courses/${concept.course}`)}
        >
          <ArrowLeft size={18} />
          Back to Course
        </button>

        <div className="concept-brand">
          <Code2 size={26} />
          <span>CodeQuest</span>
        </div>

      </header>


      {/* LESSON HEADER */}

      <section className="lesson-hero">

        <div className="lesson-badge">
          <BookOpen size={18} />
          CONCEPT {concept.order}
        </div>

        <h1>{concept.title}</h1>

        <p>{concept.description}</p>

      </section>


      {/* LESSON CONTENT */}

      <main className="lesson-content">

        <div className="lesson-main">

          {/* WHAT IS THIS CONCEPT? */}

          <div className="lesson-section">

            <h2>What is {concept.title}?</h2>

            <p>
              {concept.content || concept.description}
            </p>

          </div>


          {/* SYNTAX */}

          {concept.syntax && (
            <div className="lesson-section">

              <h2>Syntax</h2>

              <div className="code-block">

                <div className="code-header">
                  <span>Syntax</span>
                  <Code2 size={17} />
                </div>

                <pre>
                  {concept.syntax}
                </pre>

              </div>

            </div>
          )}


          {/* EXAMPLE */}

          {concept.example && (
            <div className="lesson-section">

              <h2>Java Example</h2>

              <div className="code-block">

                <div className="code-header">
                  <span>Example.java</span>
                  <Code2 size={17} />
                </div>

                <pre>
                  {concept.example}
                </pre>

              </div>

            </div>
          )}


          {/* OUTPUT */}

          {concept.output && (
            <div className="lesson-section">

              <h2>Output</h2>

              <div className="output-block">
                <pre>{concept.output}</pre>
              </div>

            </div>
          )}


          {/* KEY POINTS */}

          {concept.keyPoints &&
            concept.keyPoints.length > 0 && (
              <div className="lesson-section">

                <h2>What you learned</h2>

                <div className="learned-list">

                  {concept.keyPoints.map(
                    (point, index) => (
                      <div key={index}>

                        <CheckCircle2 size={20} />

                        <span>{point}</span>

                      </div>
                    )
                  )}

                </div>

              </div>
            )}


          {/* GAME BUTTON */}

          <div className="lesson-game-card">

            <div className="game-icon">
              <Play size={28} />
            </div>

            <div>

              <h2>Ready to practice?</h2>

              <p>
                Complete a short challenge and earn
                points for your course.
              </p>

            </div>

            <button
              className="play-game-button"
              onClick={() =>
                navigate(`/game/${concept._id}`)
              }
            >
              Play Game
              <ArrowRight size={18} />
            </button>

          </div>
          {/* CONCEPT NAVIGATION */}

          {/* CONCEPT NAVIGATION */}

          <div className="concept-navigation">

            {/* PREVIOUS */}

            <button
              className="previous-concept-button"
              disabled={!previousConcept}
              onClick={() => {
                if (previousConcept) {
                  navigate(`/concepts/${previousConcept._id}`);
                }
              }}
            >
              <ArrowLeft size={18} />

              <span>
                {previousConcept
                  ? `Previous: ${previousConcept.title}`
                  : "Previous Concept"}
              </span>
            </button>


            {/* NEXT */}

            <button
              className="next-concept-button"
              disabled={!nextConcept || !isNextUnlocked}
              onClick={() => {
                if (nextConcept && isNextUnlocked) {
                  navigate(`/concepts/${nextConcept._id}`);
                }
              }}
            >
              <span>
                {!nextConcept
                  ? "No Next Concept"
                  : isNextUnlocked
                    ? `Next: ${nextConcept.title}`
                    : "🔒 Next Concept Locked"}
              </span>

              {nextConcept && isNextUnlocked ? (
                <ArrowRight size={18} />
              ) : (
                <span>🔒</span>
              )}
            </button>

          </div>

        </div>


        {/* SIDEBAR */}

        <aside className="lesson-sidebar">

          {/* COURSE PROGRESS */}

          <div className="sidebar-card">

            <h3>Course Progress</h3>

            <div className="concept-progress-circle">
              {courseProgress?.percentage || 0}%
            </div>

            <p>
              {courseProgress?.completedConcepts || 0} of{" "}
              {courseProgress?.totalConcepts || 0} concepts completed
            </p>

          </div>


          {/* CURRENT LESSON */}

          <div className="sidebar-card">

            <h3>Current Lesson</h3>

            <div className="current-lesson">

              <CheckCircle2 size={18} />

              <span>{concept.title}</span>

              {isCompleted && (
                <span className="concept-completed-badge">
                  ✓ Completed
                </span>
              )}

            </div>

          </div>


          {/* CONCEPT INFORMATION */}

          <div className="sidebar-card">

            <h3>Concept Information</h3>

            <p>
              Concept {concept.order}
            </p>

            <p>
              Learn the concept, understand the
              example, and then complete the challenge.
            </p>

          </div>

        </aside>

      </main>

    </div>
  );
}

export default ConceptPage;