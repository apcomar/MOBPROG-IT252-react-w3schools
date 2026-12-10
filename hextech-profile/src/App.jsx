import { useState } from "react";
import GuestbookSurvey from "./components/GuestbookSurvey";

const TABS = ["Skills", "Contact", "Guestbook"];

export default function App() {
  const [activeTab, setActiveTab] = useState("Skills");

  return (
    <div className="app-shell">
      <header className="hex-header">
        <div>
          <div className="brand-title">Welcome, Summoner</div>
        </div>
      </header>

      <main>
        {/* Fixed Summoner's Profile + Navigation Bar */}
        <section className="hex-panel">
          <h1 className="section-heading">Summoner&apos;s Profile</h1>

          <div className="ranked-profile-layout">
            <aside className="ranked-banner" aria-label="Ranked Crest">
              <div className="crest-ring">
                <div className="minion-avatar">
                  <img
                    src={`${import.meta.env.BASE_URL}profile.jpg`}
                    alt="Arnie Omar Profile"
                    className="profile-photo"
                  />
                </div>
                <span className="crest-division">IV</span>
              </div>
              <div className="rank-tier">BRONZE IV</div>
              <div className="rank-lp">64 LP</div>
              <div className="lp-bar">
                <div className="lp-bar-fill" />
              </div>
            </aside>

            <article className="bio-card">
              <div className="card-tag">Summary &amp; Biography</div>
              <h2>Ang Alt+Tab Spammer na taga Taguig</h2>
              <p>
                I am Arnie Omar, an Information Technology student at Asia
                Pacific College in Taguig working across web development,
                database design, workflow automation, and hardware/software
                prototyping.
              </p>
              <p>
                I currently have no ongoing projects or a project but I am planning to make a project sooner or later.
              </p>
              <div className="pill-row">
                <span className="hex-pill">React</span>
                <span className="hex-pill">HTML &amp; CSS</span>
                <span className="hex-pill">SQL &amp; Automation</span>
              </div>
            </article>
          </div>

          <nav className="below-profile-nav" aria-label="Section Navigation">
            {TABS.map((tab) => (
              <button
                key={tab}
                type="button"
                className={`nav-btn ${activeTab === tab ? "active" : ""}`}
                onClick={() => setActiveTab(tab)}
              >
                {tab}
              </button>
            ))}
          </nav>
        </section>

        {/* Below-Profile Content Area */}
        <div className="subpage-stage">
          {activeTab === "Skills" && (
            <section className="hex-panel">
              <h2 className="section-heading">Loadout &amp; Technical Skills</h2>
              <div className="grid-2">
                <div className="hex-card">
                  <h3>Web &amp; Frontend</h3>
                  <p>React, HTML5, CSS3, Responsive Grid &amp; Flex Layouts</p>
                </div>
                <div className="hex-card">
                  <h3>Data &amp; Automation</h3>
                  <p>SQL / MySQL, Scripting, Workflow Automation</p>
                </div>
                <div className="hex-card">
                  <h3>Tools &amp; Workflow</h3>
                  <p>
                    Git &amp; GitHub Branches, VS Code, Vite, Browser DevTools
                  </p>
                </div>
              </div>
            </section>
          )}

          {activeTab === "Contact" && (
            <section className="hex-panel">
              <h2 className="section-heading">Summoner Comms &amp; Contact</h2>
              <div className="grid-2">
                <div className="hex-card">
                  <h3>Location</h3>
                  <p>Taguig, Metro Manila, Philippines</p>
                </div>
                <div className="hex-card">
                  <h3>Academic Affiliation</h3>
                  <p>Asia Pacific College &mdash; BS Information Technology</p>
                </div>
                <div className="hex-card">
                  <h3>GitHub &amp; Portfolio</h3>
                  <p>
                    https://github.com/apcomar
                  </p>
                </div>
              </div>
            </section>
          )}

          {activeTab === "Guestbook" && <GuestbookSurvey />}
        </div>
      </main>
    </div>
  );
}