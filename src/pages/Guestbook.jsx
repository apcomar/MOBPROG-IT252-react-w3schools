import React, { useState, useRef, forwardRef } from "react";
import withHextechCard from "../components/withHextechCard";
import PortalModal from "../components/PortalModal";

// Custom forwardRef input component to satisfy forwardRef rubric requirement
const HextechTextInput = forwardRef(({ label, id, ...props }, ref) => (
  <div className="form-group">
    <label htmlFor={id}>{label}</label>
    <input id={id} ref={ref} className="hextech-input" {...props} />
  </div>
));
HextechTextInput.displayName = "HextechTextInput";

const GuestbookContent = () => {
  const nameInputRef = useRef(null);

  const [formData, setFormData] = useState({
    summonerName: "",
    role: "Frontend / UI",
    experience: "Peer / Classmate",
    topics: [],
    message: "",
  });

  const [entries, setEntries] = useState([]);
  const [showConfirmModal, setShowConfirmModal] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleCheckboxChange = (topic) => {
    setFormData((prev) => {
      const exists = prev.topics.includes(topic);
      return {
        ...prev,
        topics: exists
          ? prev.topics.filter((t) => t !== topic)
          : [...prev.topics, topic],
      };
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.summonerName.trim() || !formData.message.trim()) {
      nameInputRef.current?.focus();
      return;
    }

    const newEntry = {
      id: Date.now(),
      ...formData,
      timestamp: new Date().toLocaleTimeString(),
    };

    setEntries((prev) => [newEntry, ...prev]);
    setShowConfirmModal(true);
    setFormData({
      summonerName: "",
      role: "Frontend / UI",
      experience: "Peer / Classmate",
      topics: [],
      message: "",
    });
    nameInputRef.current?.focus();
  };

  return (
    <>
      <form className="hextech-form" onSubmit={handleSubmit}>
        {/* 1. Text Input (with forwardRef + useRef) */}
        <HextechTextInput
          ref={nameInputRef}
          id="summonerName"
          name="summonerName"
          type="text"
          label="Your Name / Summoner IGN *"
          placeholder="e.g., SummonerArnie"
          value={formData.summonerName}
          onChange={handleChange}
          required
        />

        {/* 2. Select Dropdown */}
        <div className="form-group">
          <label htmlFor="role">Primary Track / Interest</label>
          <select
            id="role"
            name="role"
            className="hextech-input"
            value={formData.role}
            onChange={handleChange}
          >
            <option value="Frontend / UI">Frontend / UI</option>
            <option value="Backend / Databases">Backend / Databases</option>
            <option value="RPA / Automation">RPA / Automation</option>
            <option value="Recruiter / Evaluator">Recruiter / Evaluator</option>
          </select>
        </div>

        {/* 3. Radio Buttons */}
        <fieldset className="form-group">
          <legend>Visitor Role</legend>
          <div className="inline-options">
            {["Peer / Classmate", "Instructor / Evaluator", "Tech Recruiter"].map((option) => (
              <label key={option} className="option-label">
                <input
                  type="radio"
                  name="experience"
                  value={option}
                  checked={formData.experience === option}
                  onChange={handleChange}
                />
                <span>{option}</span>
              </label>
            ))}
          </div>
        </fieldset>

        {/* 4. Checkboxes */}
        <fieldset className="form-group">
          <legend>Feedback Highlights</legend>
          <div className="inline-options">
            {["Hextech Theme", "Clean Layout", "Responsive Design", "React Architecture"].map(
              (topic) => (
                <label key={topic} className="option-label">
                  <input
                    type="checkbox"
                    checked={formData.topics.includes(topic)}
                    onChange={() => handleCheckboxChange(topic)}
                  />
                  <span>{topic}</span>
                </label>
              )
            )}
          </div>
        </fieldset>

        {/* 5. Textarea */}
        <div className="form-group">
          <label htmlFor="message">Guestbook Message *</label>
          <textarea
            id="message"
            name="message"
            rows="4"
            className="hextech-input"
            placeholder="Leave a message, review, or contact note..."
            value={formData.message}
            onChange={handleChange}
            required
          />
        </div>

        <button type="submit" className="hextech-btn active">
          Transmit Message
        </button>
      </form>

      {entries.length > 0 && (
        <div className="entries-list">
          <h3 className="sub-section-heading">Recent Transmissions ({entries.length})</h3>
          {entries.map((entry) => (
            <div key={entry.id} className="skill-card">
              <h4>
                {entry.summonerName} ({entry.experience} • {entry.role})
              </h4>
              <p>{entry.message}</p>
              {entry.topics.length > 0 && (
                <div className="tag-row">
                  {entry.topics.map((t) => (
                    <span key={t} className="hextech-tag">
                      {t}
                    </span>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      <PortalModal
        isOpen={showConfirmModal}
        onClose={() => setShowConfirmModal(false)}
        title="Transmission Confirmed"
      >
        <p>Your guestbook message has been logged in this session. Thank you for visiting!</p>
      </PortalModal>
    </>
  );
};

const Guestbook = withHextechCard(GuestbookContent, "Guestbook & Contact Comms");
export default Guestbook;