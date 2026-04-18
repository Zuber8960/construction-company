// src/components/Services.js
import React from 'react';
import './Services.css';

const Services = () => (
  <section className="services">
    <h2>Our Services</h2>
    <div className="service">
      <h3>Residential Construction</h3>
      <img src="https://source.unsplash.com/300x200/?house" alt="Residential Construction" />
      <p>We build beautiful homes tailored to your needs.</p>
    </div>
    <div className="service">
      <h3>Commercial Construction</h3>
      <img src="https://source.unsplash.com/300x200/?office" alt="Commercial Construction" />
      <p>Expertise in large-scale commercial projects.</p>
    </div>
    <div className="service">
      <h3>Renovation Services</h3>
      <img src="https://source.unsplash.com/300x200/?renovation" alt="Renovation Services" />
      <p>Transform your existing spaces into modern environments.</p>
    </div>
  </section>
);

export default Services;
