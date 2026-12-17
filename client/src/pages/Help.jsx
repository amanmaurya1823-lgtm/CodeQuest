import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  HelpCircle,
  ChevronDown,
  ArrowLeft,
} from "lucide-react";

import "./infoPages.css";

function Help() {
  const navigate = useNavigate();

  const [openQuestion, setOpenQuestion] = useState(null);

  const faqs = [
    {
      question: "How do I start a course?",
      answer:
        "Open My Courses from the sidebar and select the course you want to learn. You can then open the available concepts and start learning.",
    },
    {
      question: "How do I complete a concept?",
      answer:
        "Read the concept lesson and understand the example and key points. After learning the concept, you can attempt its quiz or challenge.",
    },
    {
      question: "How are points earned?",
      answer:
        "Points are earned by completing quizzes and learning activities. Your earned points contribute to your overall CodeQuest progress.",
    },
    {
      question: "What happens if I fail a quiz?",
      answer:
        "You can retry the quiz. Your best score is maintained, and you need to achieve the required passing score to unlock the next concept.",
    },
    {
      question: "How do I check my progress?",
      answer:
        "Your progress can be viewed from the Dashboard and course pages. You can see completed concepts, points, and overall progress.",
    },
    {
      question: "How do I access my profile?",
      answer:
        "Click your profile name in the top-right corner of the Dashboard and select the Profile option.",
    },
  ];

  const toggleQuestion = (index) => {
    setOpenQuestion(
      openQuestion === index ? null : index
    );
  };

  return (
    <div className="info-page">
      <div className="info-card">

        <button
          className="info-back-button"
          onClick={() => navigate("/dashboard")}
        >
          <ArrowLeft size={17} />
          Back to Dashboard
        </button>

        <div className="info-icon">
          <HelpCircle size={28} />
        </div>

        <h1>Help & Support</h1>

        <p className="info-intro">
          Find answers to common questions about using CodeQuest,
          courses, quizzes, points, and your learning progress.
        </p>

        <div className="faq-section">

          <h2>Frequently Asked Questions</h2>

          <div className="faq-list">

            {faqs.map((faq, index) => (
              <div
                className={`faq-item ${
                  openQuestion === index
                    ? "faq-item-open"
                    : ""
                }`}
                key={index}
              >

                <button
                  className="faq-question"
                  onClick={() => toggleQuestion(index)}
                >
                  <span>{faq.question}</span>

                  <ChevronDown
                    size={18}
                    className={
                      openQuestion === index
                        ? "faq-chevron-open"
                        : ""
                    }
                  />
                </button>

                {openQuestion === index && (
                  <div className="faq-answer">
                    {faq.answer}
                  </div>
                )}

              </div>
            ))}

          </div>

        </div>

        <div className="help-contact-box">
          <div>
            <strong>Still need help?</strong>
            <span>
              Contact the CodeQuest team if you have another question.
            </span>
          </div>

          <button
            onClick={() => navigate("/contact")}
          >
            Contact Us
          </button>
        </div>

      </div>
    </div>
  );
}

export default Help;