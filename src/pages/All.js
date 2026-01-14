import React, { useState } from 'react';
import Navbar from '../components/Navbar/Navbar';
import Footer from '../components/Footer/Footer';
import './All.css';

import bronyaImg from '../img/bronya.jpg';
import timidoImg from '../img/timido.jpg';
import lyleImg from '../img/lyle.jpg';
import hutaoImg from '../img/hutao.jpg';
import shenheImg from '../img/shenhe.jpg';
import saraImg from '../img/sara.jpg';
import images from '../img';
import vid1 from '../vid/vid1.mp4';
import vid2 from '../vid/vid2.mp4';

const All = () => {
  const [contact, setContact] = useState({ name: '', email: '', message: '' });

  const submit = (e) => {
    e.preventDefault();
    alert('Thanks! We received your message.');
    setContact({ name: '', email: '', message: '' });
  };

  return (
    <div>
      <Navbar />

      {/* Hero */}
      <section className="section hero container" id="home">
        <h1>Ariel's Fanpage</h1>
        <p>Simple, clean and easy to scroll. Explore highlights below.</p>
      </section>

      {/* About / Content */}
      <section className="section container" id="about">
        <h2 className="section-title">Webpage's Content</h2>
        <div className="row">
          <div className="card grid-card">
            <div className="pad">
              <h3>Animation</h3>
              <p>Fan-made animations curated for you.</p>
            </div>
          </div>
          <div className="card grid-card">
            <div className="pad">
              <h3>Videos</h3>
              <p>Favorite edits and PVs.</p>
            </div>
          </div>
          <div className="card grid-card">
            <div className="pad">
              <h3>Artworks</h3>
              <p>Latest winning art pieces.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Users of the Day */}
      <section className="section container" id="users">
        <h2 className="section-title">Users of the Day</h2>
        <div className="row">
          <div className="card grid-card"><img src={bronyaImg} alt="Bronya" /><div className="pad"><h3>Bronya Zaychick</h3></div></div>
          <div className="card grid-card"><img src={timidoImg} alt="Timido" /><div className="pad"><h3>Timido</h3></div></div>
          <div className="card grid-card"><img src={lyleImg} alt="Lyle" /><div className="pad"><h3>Lyle</h3></div></div>
        </div>
      </section>

      {/* Art of the Month */}
      <section className="section container" id="art">
        <h2 className="section-title">Art of the Month</h2>
        <div className="row">
          <div className="card grid-card"><img src={hutaoImg} alt="Hu Tao" /><div className="pad"><h3>Hu Tao · Tom</h3></div></div>
          <div className="card grid-card"><img src={shenheImg} alt="Shenhe" /><div className="pad"><h3>Shenhe · Ivan006</h3></div></div>
          <div className="card grid-card"><img src={saraImg} alt="Sara" /><div className="pad"><h3>Sara · RaidenSimp</h3></div></div>
        </div>

        <div className="row" style={{ marginTop: '24px' }}>
          <div className="card grid-card"><img src={images.art1} alt="Yao Yao & Qiqi" /><div className="pad"><h3>Yao Yao & Qiqi</h3></div></div>
          <div className="card grid-card"><img src={images.art2} alt="Mona & Lumine" /><div className="pad"><h3>Mona & Lumine</h3></div></div>
          <div className="card grid-card"><img src={images.yae} alt="Yae & Raiden" /><div className="pad"><h3>Yae & Raiden</h3></div></div>
        </div>
      </section>

      {/* Featured Videos */}
      <section className="section container" id="videos">
        <h2 className="section-title">Featured Videos</h2>
        <div className="row">
          <div className="card video-card">
            <video src={vid2} controls></video>
            <div className="pad"><h3>Paripi Koumei · OP</h3></div>
          </div>
          <div className="card video-card">
            <video src={vid1} controls></video>
            <div className="pad"><h3>We Are Japanese Goblin</h3></div>
          </div>
        </div>
      </section>

      {/* Quick Contact */}
      <section className="section container" id="contact">
        <h2 className="section-title">Contact</h2>
        <div className="card contact-card" style={{ padding: '24px' }}>
          <form onSubmit={submit}>
            <input type="text" placeholder="Name" value={contact.name} onChange={(e)=>setContact({...contact, name:e.target.value})} />
            <input type="email" placeholder="Email" value={contact.email} onChange={(e)=>setContact({...contact, email:e.target.value})} />
            <textarea rows="5" placeholder="Message" value={contact.message} onChange={(e)=>setContact({...contact, message:e.target.value})}></textarea>
            <button className="btn btn-accent" type="submit">Send</button>
          </form>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default All;