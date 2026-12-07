import React from 'react';

const ProjectCard = ({ title, course, techStack, isCompleted, onSelect }) => {
  // CSS-in-JS Object
  const cardStyle = {
    border: '1px solid #ddd',
    borderRadius: '8px',
    padding: '1.2rem',
    backgroundColor: isCompleted ? '#ffffff' : '#fff8e7', // Ternary Operator
    boxShadow: '0 2px 5px rgba(0,0,0,0.1)'
  };

  // JSX If Statement (handled via variable before return)
  let statusBadge;
  if (isCompleted) {
    statusBadge = <span style={{ color: 'green', fontWeight: 'bold' }}>✓ Completed</span>;
  } else {
    statusBadge = <span style={{ color: 'orange', fontWeight: 'bold' }}>⏳ Ongoing APC Project</span>;
  }

  return (
    <div style={cardStyle} onClick={onSelect}>
      <h3>{title}</h3>
      <p>Course: {course}</p>
      <p>Tech Stack: {techStack}</p>
      {statusBadge}
    </div>
  );
};

export default ProjectCard;
