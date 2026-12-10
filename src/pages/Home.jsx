import React from "react";
import withHextechCard from "../components/withHextechCard";

const HomeContent = () => {
  const skillGroups = [
    {
      title: "Web & Frontend",
      items: "React, React Router, HTML5, CSS3, Responsive Grid & Flex Layouts",
    },
    {
      title: "Data & Automation",
      items: "SQL / MySQL, Scripting, Workflow Automation",
    },
    {
      title: "Tools & Workflow",
      items: "Git & GitHub Branches, VS Code, Vite, Browser DevTools",
    },
  ];

  return (
    <>
      <div className="profile-grid">
        <div className="avatar-card">
          <div className="avatar-ring">
            <img
              src={`${import.meta.env.BASE_URL}profile.jpg`}
              alt="Arnie Omar Profile"
              className="profile-photo"
            />
          </div>
          <span className="rank-badge">IV</span>
          <h3 className="rank-title">BRONZE IV</h3>
          <p className="rank-lp">64 LP</p>
          <div className="lp-bar">
            <div className="lp-fill" style={{ width: "64%" }} />
          </div>
        </div>

        <div className="bio-card">
          <span className="bio-label">SUMMARY &amp; BIOGRAPHY</span>
          <h3 className="bio-headline">Ang Alt+Tab Spammer na taga Taguig</h3>
          <p>
            I am Arnie Omar, an Information Technology student at Asia Pacific College in
            Taguig working across web development, database design, workflow automation, and
            hardware/software prototyping.
          </p>
          <p>
            I currently have no ongoing projects or a project but I am planning to make a
            project sooner or later.
          </p>
          <div className="tag-row">
            {["React", "HTML & CSS", "SQL & Automation"].map((tag) => (
              <span key={tag} className="hextech-tag">
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      <h3 className="sub-section-heading">Loadout &amp; Technical Skills</h3>
      <div className="skills-grid">
        {skillGroups.map(({ title, items }) => (
          <div key={title} className="skill-card">
            <h4>{title}</h4>
            <p>{items}</p>
          </div>
        ))}
      </div>
    </>
  );
};

const Home = withHextechCard(HomeContent, "Summoner's Profile");
export default Home;