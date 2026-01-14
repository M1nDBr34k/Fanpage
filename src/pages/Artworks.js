import React from 'react';
import Navbar from '../components/Navbar/Navbar';
import Footer from '../components/Footer/Footer';
import './Artworks.css';
import images from '../img';

const Artworks = () => {
  return (
    <div>
      <Navbar />
      <section className="art-header">
        <h1>Fan Arts and Creators</h1>
      </section>

      <section className="art">
        <h1>Genshin Impact</h1>
        <p>created by: 007</p>
        <div className="row">
          <div className="Fanart-col">
            <img src={images.art1} alt="Yao Yao & Qiqi" />
            <h3>Yao Yao & Qiqi</h3>
          </div>
          <div className="Fanart-col">
            <img src={images.art2} alt="Mona & Lumine" />
            <h3>Mona & Lumine</h3>
          </div>
          <div className="Fanart-col">
            <img src={images.yae} alt="Yae & Raiden" />
            <h3>Yae & Raiden</h3>
          </div>
        </div>
      </section>

      <section className="art">
        <h1>Violet Evergarden</h1>
        <p>created by: Kana Akatsuki</p>
        <div className="row">
          <div className="Fanart-col">
            <img src={images.art3} alt="Violet Evergarden" />
            <h3></h3>
          </div>
          <div className="Fanart-col">
            <img src={images.art4} alt="Violet Evergarden" />
            <h3></h3>
          </div>
          <div className="Fanart-col">
            <img src={images.art5} alt="Violet Evergarden" />
            <h3></h3>
          </div>
        </div>
      </section>

      <section className="art">
        <h1>Manga Covers</h1>
        <p>Samples by: Neil3641</p>
        <div className="row">
          <div className="Fanart-col">
            <img src={images.art6} alt="Goddess Cafe" />
            <h3>Cover Idea<br />Goddess Cafe</h3>
          </div>
          <div className="Fanart-col">
            <img src={images.art7} alt="Girlfriend Girlfriend" />
            <h3>Girlfriend Girlfriend<br />Cover Idea</h3>
          </div>
          <div className="Fanart-col">
            <img src={images.art8} alt="Otome Game" />
            <h3>Otome Game<br />Cover</h3>
          </div>
        </div>
      </section>

      <section className="art">
        <h1>Scenery</h1>
        <p>created by: Scenerymania</p>
        <div className="row">
          <div className="Fanart-col">
            <img src={images.art9} alt="Cyperpunk" />
            <h3>Cyperpunk</h3>
          </div>
          <div className="Fanart-col">
            <img src={images.art10} alt="Traditional" />
            <h3>Traditional</h3>
          </div>
          <div className="Fanart-col">
            <img src={images.art11} alt="Dessert Scenery" />
            <h3>Dessert Scenery</h3>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Artworks;
