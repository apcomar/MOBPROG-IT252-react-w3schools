import { useState } from "react";

export default function GuestbookSurvey() {
  const [visitorName, setVisitorName] = useState("");
  const [role, setRole] = useState("Classmate / Reviewer");
  const [rating, setRating] = useState("5 - Hextech Masterwork");
  const [comment, setComment] = useState("");
  const [entries, setEntries] = useState([
    {
      id: 1,
      name: "Sample Visitor",
      role: "Reviewer",
      rating: "5 - Hextech Masterwork",
      comment: "Clean Hextech styling and easy navigation across sections."
    }
  ]);

  function handleSubmit(e) {
    e.preventDefault();
    if (!visitorName.trim() || !comment.trim()) return;

    const newEntry = {
      id: Date.now(),
      name: visitorName.trim(),
      role,
      rating,
      comment: comment.trim()
    };

    setEntries((prev) => [newEntry, ...prev]);
    setVisitorName("");
    setComment("");
  }

  return (
    <section className="hex-panel">
      <h2 className="section-heading">Visitor Survey &amp; Guestbook</h2>
      <p>
        Leave feedback on the Hextech profile design. Entries stay in current
        session memory only (no data is saved).
      </p>

      <form onSubmit={handleSubmit} className="grid-2">
        <div>
          <div className="form-group">
            <label htmlFor="visitorName">Your Name</label>
            <input
              id="visitorName"
              type="text"
              placeholder="Enter your name"
              value={visitorName}
              onChange={(e) => setVisitorName(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="visitorRole">Visitor Role</label>
            <select
              id="visitorRole"
              value={role}
              onChange={(e) => setRole(e.target.value)}
            >
              <option value="Classmate / Reviewer">Classmate / Reviewer</option>
              <option value="Instructor">Instructor</option>
              <option value="Fellow Gamer / Dev">Fellow Gamer / Dev</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="hexRating">Theme &amp; Layout Rating</label>
            <select
              id="hexRating"
              value={rating}
              onChange={(e) => setRating(e.target.value)}
            >
              <option value="5 - Hextech Masterwork">5 - Hextech Masterwork</option>
              <option value="4 - Solid Build">4 - Solid Build</option>
              <option value="3 - Needs Polish">3 - Needs Polish</option>
            </select>
          </div>
        </div>

        <div>
          <div className="form-group">
            <label htmlFor="visitorComment">Guestbook Message</label>
            <textarea
              id="visitorComment"
              rows="5"
              placeholder="Write a comment or survey note..."
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="submit-btn">
            Post to Guestbook
          </button>
        </div>
      </form>

      <div className="entry-list">
        {entries.map((entry) => (
          <div key={entry.id} className="entry-item">
            <div className="entry-header">
              <strong>
                {entry.name} ({entry.role})
              </strong>
              <span>{entry.rating}</span>
            </div>
            <p>{entry.comment}</p>
          </div>
        ))}
      </div>
    </section>
  );
}