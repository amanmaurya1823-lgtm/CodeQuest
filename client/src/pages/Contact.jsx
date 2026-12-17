import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Mail,
  MessageSquare,
  ArrowLeft,
  Send,
} from "lucide-react";

import "./infoPages.css";

function Contact() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });

    setSubmitted(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !form.name.trim() ||
      !form.email.trim() ||
      !form.message.trim()
    ) {
      return;
    }

    const subject = encodeURIComponent(
      "CodeQuest Support Request"
    );

    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\nMessage:\n${form.message}`
    );

    window.location.href =
      `mailto:support@codequest.com?subject=${subject}&body=${body}`;

    setSubmitted(true);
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
          <MessageSquare size={28} />
        </div>

        <h1>Contact Us</h1>

        <p className="info-intro">
          Have a question, suggestion, or issue with CodeQuest?
          Send us a message and we will review your request.
        </p>

        <div className="contact-layout">

          <div className="contact-information">

            <h2>Get in Touch</h2>

            <p>
              Use the form to send your question or feedback.
            </p>

            <div className="contact-detail">
              <Mail size={19} />

              <div>
                <strong>Email</strong>
                <span>support@codequest.com</span>
              </div>
            </div>

          </div>

          <form
            className="contact-form"
            onSubmit={handleSubmit}
          >

            <div className="form-group">
              <label htmlFor="name">
                Name
              </label>

              <input
                id="name"
                name="name"
                type="text"
                value={form.name}
                onChange={handleChange}
                placeholder="Enter your name"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">
                Email
              </label>

              <input
                id="email"
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                placeholder="Enter your email"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="message">
                Message
              </label>

              <textarea
                id="message"
                name="message"
                value={form.message}
                onChange={handleChange}
                placeholder="Write your message..."
                rows="6"
                required
              />
            </div>

            <button
              type="submit"
              className="send-message-button"
            >
              <Send size={16} />
              Send Message
            </button>

            {submitted && (
              <p className="contact-success">
                Your email application has been opened.
              </p>
            )}

          </form>

        </div>

      </div>
    </div>
  );
}

export default Contact;