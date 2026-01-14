import React from 'react';
import Navbar from '../components/Navbar/Navbar';
import Footer from '../components/Footer/Footer';
import './About.css';
import usImg from '../img/us.png';

const About = () => {
  return (
    <div>
      <Navbar />

      <section className="about-page split">
        <div className="split-image-wrap">
          <img src={usImg} alt="About Us" className="split-image" />
        </div>
        <div className="about-content">
          <h1>Ariel's Fanpage</h1>
          <p>
            This webpage is for people who share interest in any sort of media<br />
            someday maybe canva find people who is willing to collaborate in making a gamer<br />
            About this experience ---&gt;
          </p>
          <a href="" className="hero-btn red-btn">Explore Now</a>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;
