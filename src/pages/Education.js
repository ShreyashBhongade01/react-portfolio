// src/pages/Education.js
import React from 'react';

const Education = () => {
  const education = [
    { degree: 'B.Sc. Computer Science', institute: 'University XYZ', year: '2023 - Present' },
    { degree: 'Class 12 (Science)', institute: 'ABC Higher Secondary', year: '2021 - 2023' }
  ];

  return (
    <div className="container">
      <h2>Education</h2>
      <ul className="list">
        {education.map(item => (
          <li key={item.degree}>
            <strong>{item.degree}</strong> — {item.institute} <span style={{color:'#666'}}>({item.year})</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Education;