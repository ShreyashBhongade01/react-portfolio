// src/pages/Skills.js
import React from 'react';

const Skills = () => {
  const skillList = [
    'HTML', 'CSS', 'JavaScript', 'Java', 'Python', 'React.js',
    'Git & GitHub', 'IoT Development', 'Machine Learning Basics'
  ];

  return (
    <div className="container">
      <h2>My Skills</h2>
      <ul className="list">
        {skillList.map(skill => <li key={skill}>{skill}</li>)}
      </ul>
    </div>
  );
};

export default Skills;