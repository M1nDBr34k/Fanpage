import React from 'react';
import Navbar from '../components/Navbar/Navbar';
import Footer from '../components/Footer/Footer';
import './Videos.css';
import vid1 from '../vid/vid1.mp4';
import vid2 from '../vid/vid2.mp4';
import vid3 from '../vid/vid3.mp4';
import vid4 from '../vid/vid4.mp4';

const Videos = () => {
  const videos = [
    {
      id: 1,
      title: "Its Yah Boy Kongming Opening Song",
      description: "Paripi Koumei Opening Theme 'Chitty Chitty Bang Bang (チキチキバンバン)' by QUEENDOM. TV Anime 'Ya Boy Kongming!' Opening Theme. Endcard made by me.",
      src: vid2
    },
    {
      id: 2,
      title: "We Are Japanese Goblin",
      description: "My first time making a PV like this! Overall it took me about 3 weeks to make this. #東方MMD #TouhouMMD",
      src: vid1
    },
    {
      id: 3,
      title: "Genshin Impact Fan Animation - Slumber Party Ft: Toxic",
      description: "Check out the original creator's work at bilibili.com/video/BV1334 - support the creator!",
      src: vid3
    },
    {
      id: 4,
      title: "[Genshin Impact] Journey with You Across the Mortal World",
      description: "It's been a long time since our last video. This is one of our most satisfied Genshin Impact videos with the highest completion.",
      src: vid4
    }
  ];

  return (
    <div>
      <Navbar />
      <section className="media-header">
        <h1>Animations</h1>
      </section>

      <section className="videos-container">
        <div className="videos-grid">
          {videos.map((video) => (
            <div key={video.id} className="video-card">
              <div className="video-thumbnail">
                <video src={video.src} controls></video>
              </div>
              <div className="video-info">
                <h2>{video.title}</h2>
                <p>{video.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Videos;
