import React from "react";
import AboutImage from "../../assets/about-image.png";
import CV from '../../assets/Resume.pdf'
import "./Aboutme.css";

const Aboutme = () => {
  return (
    
    <section>
      <div className="wrapper flex p-block-5 gap-4 border-btm">
        {/* About me image section */}
        
        <div className="about-image">
          <img src={AboutImage} />
        </div>

        {/* About me Content section */}
        <div className="about-content">
          <span className="sub-text overlay-text" datatype="About me">
            About me
          </span>
          <h2>
            Who is <span className="green-text"> Vishnu Attri</span>
          </h2>
          <p className="p-block-2">
            A Frontend Web developer About clean code, modern design, user
            experince, and building responsive, accessible, and high-performing
            digital products.
          </p>
        <div className="flex m-block-1 gap-2">
          <div>
            <h6>04+</h6>
            <p>Project Complete</p>
          </div>

          <div>
            <h6>02+</h6>
            <p>Years Experince</p>
          </div>

          <div>
            <h6>06+</h6>
            <p>Technical Skills</p>
          </div>
        </div>

              <a href={CV} download="MyCV" className="btn p-block-5">Download CV</a>
        </div>
      </div>
    </section>
  );
};

export default Aboutme;
