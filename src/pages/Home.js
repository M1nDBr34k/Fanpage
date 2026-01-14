import React from 'react';
// Note: Removed unused Link import after updating hero content.
import Navbar from '../components/Navbar/Navbar';
import Footer from '../components/Footer/Footer';
import './Home.css';
import bronyaImg from '../img/bronya.jpg';
import timidoImg from '../img/timido.jpg';
import lyleImg from '../img/lyle.jpg';
import hutaoImg from '../img/hutao.jpg';
import shenheImg from '../img/shenhe.jpg';
import saraImg from '../img/sara.jpg';
import chikaGif from '../img/chika.gif';
import meguminGif from '../img/megumin.gif';
import umaruGif from '../img/umaru.gif';

const Home = () => {
  return (
    <div>
      <section className="header">
        <Navbar />
        <div className="text-box">
          <p>
            Our website is currently under maintenance. We’re working hard to improve your
            experience and will be back shortly. Thank you for your patience.
          </p>
        </div>
      </section>

      {/* Course */}
      <section className="course">
        <h1>Webpage's Content</h1>
        <p>This is the Content<br />of my page</p>

        <div className="row">
          <div className="course-col">
            <h3>Animation</h3>
            <p>Animations by different users</p>
          </div>
          <div className="course-col">
            <h3>Videos</h3>
            <p>Fan made videos</p>
          </div>
          <div className="course-col">
            <h3>Artworks</h3>
            <p>Latest Art Works</p>
          </div>
        </div>
      </section>

      {/* FlameChasers */}
      <section className="FlameChasers">
        <h1>Users of the Day</h1>
        <p>People who Participated<br />in this Web</p>
        <div className="row">
          <div className="FlameChasers-col">
            <img src={bronyaImg} alt="Bronya" />
            <div className="layer">
              <h3>Bronya Zaychick</h3>
            </div>
          </div>
          <div className="FlameChasers-col">
            <img src={timidoImg} alt="Timido" />
            <div className="layer">
              <h3>Timido</h3>
            </div>
          </div>
          <div className="FlameChasers-col">
            <img src={lyleImg} alt="Lyle" />
            <div className="layer">
              <h3>Lyle</h3>
            </div>
          </div>
        </div>
      </section>

      {/* Art */}
      <section className="art">
        <h1>Art of the Month</h1>
        <p>Art Contest Winner<br />of the Week</p>
        <div className="row">
          <div className="Fanart-col">
            <img src={hutaoImg} alt="Hu tao" />
            <h3>Hu tao<br />Created by: Tom</h3>
          </div>
          <div className="Fanart-col">
            <img src={shenheImg} alt="Shenhe" />
            <h3>Shenhe<br />created by: Ivan006</h3>
          </div>
          <div className="Fanart-col">
            <img src={saraImg} alt="Sara" />
            <h3>Sara<br />created by: RaidenSimp</h3>
          </div>
        </div>
      </section>

      {/* Comments */}
      <section className="comments">
        <h1>Comment Section</h1>
        <p>People Comments Below</p>
        <div className="row">
          <div className="comment-col">
            <img src={chikaGif} alt="Fujiwara" />
            <div>
              <p>Ohhh My God this<br />weeks art are on fire i like it</p>
              <h3>Fujiwara</h3>
            </div>
          </div>
          <div className="comment-col">
            <img src={meguminGif} alt="Megumin" />
            <div>
              <p>the Shenhe one<br />is so good !</p>
              <h3>Megumin</h3>
            </div>
          </div>
          <div className="comment-col">
            <img src={umaruGif} alt="Umaru-chan" />
            <div>
              <p>I simp for Kujou Sara<br />Love it !</p>
              <h3>Umaru-chan</h3>
            </div>
          </div>
        </div>
      </section>

      {/* Comment Section */}
      <section className="commentsection">
        <div className="comment-box">
          <h2>Comment</h2>
          <form action="#">
            <textarea name="comment" placeholder="Type your Comment..."></textarea>
            <button type="submit">Post Comment</button>
          </form>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Home;
