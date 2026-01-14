import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import './Index.css';
import tokyoHero from '../img/Tokyo-5+.jpg';

function Index() {
  useEffect(() => {
    const canvas = document.querySelector('canvas');
    if (!canvas) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const ctx = canvas.getContext('2d');

    const TOTAL = 100;
    const petalArray = [];

    const petalImg = new Image();
    petalImg.src = 'https://djjjk9bjm164h.cloudfront.net/petal.png';
    petalImg.addEventListener('load', () => {
      for (let i = 0; i < TOTAL; i++) {
        petalArray.push(new Petal());
      }
      render();
    });

    function render() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      petalArray.forEach(petal => petal.animate());
      window.requestAnimationFrame(render);
    }

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    let mouseX = 0;
    const touchHandler = (e) => {
      mouseX = (e.clientX || e.touches[0].clientX) / window.innerWidth;
    };
    window.addEventListener('mousemove', touchHandler);
    window.addEventListener('touchmove', touchHandler);

    class Petal {
      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = (Math.random() * canvas.height * 2) - canvas.height;
        this.w = 25 + Math.random() * 15;
        this.h = 20 + Math.random() * 10;
        this.opacity = 0;
        this.maxOpacity = (this.w / 40) * 0.4; // More transparent
        this.flip = Math.random();
        this.lifespan = 0;
        this.maxLifespan = 300 + Math.random() * 200;

        this.xSpeed = 0.5 + Math.random() * 0.8; // Slower
        this.ySpeed = 0.3 + Math.random() * 0.5; // Slower
        this.flipSpeed = Math.random() * 0.02;
      }

      draw() {
        if (this.y > canvas.height || this.x > canvas.width) {
          this.x = -petalImg.width;
          this.y = (Math.random() * canvas.height * 2) - canvas.height;
          this.xSpeed = 0.5 + Math.random() * 0.8;
          this.ySpeed = 0.3 + Math.random() * 0.5;
          this.flip = Math.random();
          this.lifespan = 0;
        }

        // Fade in and fade out
        if (this.lifespan < 50) {
          this.opacity = (this.lifespan / 50) * this.maxOpacity;
        } else if (this.lifespan > this.maxLifespan - 50) {
          this.opacity = ((this.maxLifespan - this.lifespan) / 50) * this.maxOpacity;
        } else {
          this.opacity = this.maxOpacity;
        }

        ctx.globalAlpha = this.opacity;
        ctx.drawImage(
          petalImg,
          this.x,
          this.y,
          this.w * (0.6 + (Math.abs(Math.cos(this.flip)) / 3)),
          this.h * (0.8 + (Math.abs(Math.sin(this.flip)) / 5))
        );
      }

      animate() {
        this.x += this.xSpeed + mouseX * 5;
        this.y += this.ySpeed + mouseX * 2;
        this.flip += this.flipSpeed;
        this.lifespan++;
        this.draw();
      }
    }

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', touchHandler);
      window.removeEventListener('touchmove', touchHandler);
    };
  }, []);

  return (
    <div className="index-page">
      <canvas className="petal-canvas"></canvas>

      <section className="hero split">
        <div className="split-image-wrap">
          <img src={tokyoHero} alt="Tokyo" className="split-image" />
        </div>

        <div className="login-panel">
          <h2 className="login-title">••• VISIT</h2>
          <h1 className="japan-title">JAPAN</h1>
          <p className="japan-copy">
            Spend your magical day only in Japan because lots of things can happen in this beautiful country. Get your trip advisor by the most experienced guide on japvibes.com. Get your tickets now!
          </p>
          <Link to="/home" className="learn-btn">LEARN MORE</Link>
          <div className="socials">
            <a className="social-btn" href="#" aria-label="Facebook"><i className="fa-brands fa-facebook"></i></a>
            <a className="social-btn" href="#" aria-label="Twitter"><i className="fa-brands fa-twitter"></i></a>
            <a className="social-btn" href="#" aria-label="Instagram"><i className="fa-brands fa-instagram"></i></a>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Index;
