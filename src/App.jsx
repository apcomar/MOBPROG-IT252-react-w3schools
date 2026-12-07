import React, { useState, useContext } from 'react';
import { ThemeProvider, ThemeContext } from './context/ThemeContext';
import ProjectCard from './components/ProjectCard';
import Modal from './components/Modal';
import './styles/variables.scss';

const ProfileContent = () => {
  const { state, dispatch } = useContext(ThemeContext);
  const [selectedProject, setSelectedProject] = useState(null);

  const projects = [
    {
      title: 'Personal Portfolio App',
      course: 'MOBPROG-IT252',
      techStack: 'React, SCSS, Vite',
      isCompleted: true,
    },
    {
      title: 'Inventory Tracking Database',
      course: 'DATAMA2',
      techStack: 'SQL, ERD, React',
      isCompleted: false,
    },
  ];

  const appStyle = {
    backgroundColor: state.darkMode ? '#121212' : '#f9f9f9',
    color: state.darkMode ? '#ffffff' : '#222222',
    minHeight: '100vh',
    padding: '2rem',
    transition: 'all 0.3s ease',
  };

  return (
    <div style={appStyle}>
      <header className="apc-banner">
        <h1>Asia Pacific College — Student Profile</h1>
      </header>

      <div style={{ maxWidth: '800px', margin: '1.5rem auto' }}>
        <button
          onClick={() => dispatch({ type: 'TOGGLE_THEME' })}
          style={{ marginBottom: '1.5rem', padding: '0.5rem 1rem', cursor: 'pointer' }}
        >
          Switch to {state.darkMode ? 'Light' : 'Dark'} Mode
        </button>

        <div style={{ display: 'grid', gap: '1rem' }}>
          {projects.map((proj, index) => (
            <ProjectCard
              key={index}
              title={proj.title}
              course={proj.course}
              techStack={proj.techStack}
              isCompleted={proj.isCompleted}
              onSelect={() => setSelectedProject(proj.title)}
            />
          ))}
        </div>
      </div>

      <Modal
        isOpen={Boolean(selectedProject)}
        onClose={() => setSelectedProject(null)}
        projectTitle={selectedProject}
      />
    </div>
  );
};

function App() {
  return (
    <ThemeProvider>
      <ProfileContent />
    </ThemeProvider>
  );
}

export default App;
