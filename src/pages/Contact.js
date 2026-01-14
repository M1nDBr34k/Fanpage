import React, { useState } from 'react';
import Navbar from '../components/Navbar/Navbar';
import Footer from '../components/Footer/Footer';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Here you can implement the form submission logic
    console.log('Form submitted:', formData);
    alert('Thank you for your message!');
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <div>
      <section className="report-header">
        <Navbar />
        <h1>Report Issue</h1>
      </section>

      <section className="location">
        <iframe 
          src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d7892.402462699952!2d124.6396874!3d8.4798047!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x32fff2d9810e9e81%3A0x2edcd5b84a6de2a2!2sCagayan%20de%20Oro%2C%20Misamis%20Oriental!5e0!3m2!1sen!2sph!4v1649539131918!5m2!1sen!2sph" 
          width="600" 
          height="450" 
          style={{ border: 0 }} 
          allowFullScreen="" 
          loading="lazy" 
          referrerPolicy="no-referrer-when-downgrade"
          title="Location Map"
        ></iframe>
      </section>

      <section className="contact-us">
        <div className="row">
          <div className="contact-col">
            <div>
              <span>
                <h1>P6 Z10 Upper Carmen</h1>
                <p>Near Basketball Court</p>
              </span>
            </div>
            <div>
              <span>
                <h1>09770874626</h1>
                <p>Monday to Saturday</p>
              </span>
            </div>
            <div>
              <span>
                <h1>villartaariel@gmail.com</h1>
                <p>Email us</p>
              </span>
            </div>
          </div>
          <div className="contact-col">
            <form onSubmit={handleSubmit}>
              <input 
                type="text" 
                name="name" 
                placeholder="Enter your Name" 
                value={formData.name}
                onChange={handleChange}
                required 
              />
              <input 
                type="email" 
                name="email" 
                placeholder="Enter email address" 
                value={formData.email}
                onChange={handleChange}
                required 
              />
              <input 
                type="text" 
                name="subject" 
                placeholder="Enter your subject" 
                value={formData.subject}
                onChange={handleChange}
                required 
              />
              <textarea 
                rows="8" 
                name="message" 
                placeholder="Message"
                value={formData.message}
                onChange={handleChange}
              ></textarea>
              <button type="submit" className="hero-btn red-btn">Send</button>
            </form>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Contact;
