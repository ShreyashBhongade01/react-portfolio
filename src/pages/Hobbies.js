// src/pages/Hobbies.js
import React from 'react';

const Hobbies = () => {
  const hobbyList = [
    'Gaming', 'Music', 'Coding Projects', 'IoT Development', 'Reading Tech Blogs'
  ];

  return (
    <div className="container">
      <h2>Hobbies & Interests</h2>
      <ul className="list">
        {hobbyList.map(hobby => <li key={hobby}>{hobby}</li>)}
      </ul>
    </div>
  );
};

export default Hobbies;