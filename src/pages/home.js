// src/pages/Home.js
import React from 'react';
import profilePhoto from '../assets/profilephoto.jpeg';

const Home = () => {
  return (
    <>
      <header className="header">
        <img src={profilePhoto} alt="Shreyash Bhongade" className="profile-img" />
        <h1>Shreyash Bhongade</h1>
        <p>I am a Computer Science student passionate about Web Development, Programming, and Technology.</p>
      </header>

      <section className="cards">
        <div className="card">
          <h3>CNN Building</h3>
          <p>Crafting CNN projects with proper image recognition.</p>
        </div>
        <div className="card">
          <h3>IOT Projects</h3>
          <p>Building complex IoT projects with innovative solutions.</p>
        </div>
        <div className="card">
          <h3>Web Development</h3>
          <p>Using HTML, CSS, and JavaScript to build functional websites.</p>
        </div>
      </section>
    </>
  );
};

export default Home;