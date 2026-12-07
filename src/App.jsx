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
      title: 'Work in Progress',
      course: 'MOBPROG-IT252',
      techStack: 'React, SCSS, Vite',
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
      <header className="apc-banner" style={{ borderRadius: '8px', padding: '1.5rem' }}>
        <h1 style={{ margin: 0, fontSize: '2rem', letterSpacing: '0.5px' }}>
          Your Full Name
        </h1>
        <p style={{ margin: '0.5rem 0 0', color: '#ffffff', fontWeight: '500' }}>
          Asia Pacific College • MOBPROG-IT252 Student Portfolio
        </p>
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
