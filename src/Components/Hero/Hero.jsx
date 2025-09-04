import React from "react";
import HeroImage from "../../assets/hero-image.png";
import CV from '../../assets/Resume.pdf';
import './Hero.css'

function Hero() {
  return (
    
    <section>
      {/* hero-content-section */}
      
      <div className="flex wrapper hero-section gap-2">
        <div className="hero-content">
          <span className="sub-text">Hello there</span>
          <h1>
            <span className="green-text">I'm Vishnu Attri,</span>
            <br />
            Frontend Web Developer.
          </h1>
          <p className="para">
            Hii I m vishnu Attri Frontend web developer full responsive design
            and created 6+ project based UI/UX design
          </p>
          <div className="flex gap-2">
            <a href="#" className="btn">My works</a>
            <a href={CV} download="MyCV" className="btn border-btn">Download CV</a>
          </div>
        </div>

        {/* hero image section */}

        <div className="hero-image">
          <img src={HeroImage} />
        </div>
      </div>
    </section>
  );
}

export default Hero;
