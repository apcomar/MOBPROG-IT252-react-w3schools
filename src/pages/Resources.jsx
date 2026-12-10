import React from "react";
import withHextechCard from "../components/withHextechCard";

const ResourcesContent = () => {
  const resources = [
    {
      category: "Tutorials & Documentation",
      items: [
        {
          name: "W3Schools React Tutorial",
          url: "https://www.w3schools.com/react/",
          note: "Reference for React ES6, components, hooks, forms, and routing concepts.",
        },
        {
          name: "React Official Docs (createPortal, forwardRef, Hooks)",
          url: "https://react.dev/",
          note: "Reference for Portal modals, ref forwarding, and state hooks.",
        },
        {
          name: "Vite Static Asset & Base Path Guide",
          url: "https://vite.dev/guide/assets.html",
          note: "Used import.meta.env.BASE_URL to resolve assets on GitHub Pages.",
        },
      ],
    },
    {
      category: "Libraries & Tooling",
      items: [
        {
          name: "React & React Router DOM",
          url: "https://reactrouter.com/",
          note: "Client-side multi-page routing across Home, Gallery, Guestbook, and Resources.",
        },
        {
          name: "GitHub Actions & GitHub Pages",
          url: "https://docs.github.com/en/pages",
          note: "Automated CI/CD deployment from feature/customize_my_website.",
        },
      ],
    },
    {
      category: "Design Inspiration & Assets",
      items: [
        {
          name: "League of Legends Hextech UI Aesthetic",
          url: "https://www.leagueoflegends.com/",
          note: "Visual inspiration for dark navy surfaces, gold framing, and cyan highlights.",
        },
        {
          name: "Personal Profile Photo (public/profile.jpg)",
          url: "https://github.com/apcomar/MOBPROG-IT252-react-w3schools",
          note: "Original portrait owned by Arnie Omar.",
        },
      ],
    },
  ];

  return (
    <div className="resources-wrapper">
      {resources.map(({ category, items }) => (
        <div key={category} className="resource-section">
          <h3 className="sub-section-heading">{category}</h3>
          <div className="skills-grid">
            {items.map(({ name, url, note }) => (
              <div key={name} className="skill-card">
                <h4>
                  <a href={url} target="_blank" rel="noreferrer" className="hextech-link">
                    {name} ↗
                  </a>
                </h4>
                <p>{note}</p>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

const Resources = withHextechCard(ResourcesContent, "Resource Documentation & Credits");
export default Resources;