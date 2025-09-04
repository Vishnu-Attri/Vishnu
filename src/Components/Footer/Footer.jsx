import React from "react";
import {FaFacebookF, FaWhatsapp,FaLinkedin,} from "react-icons/fa";
import { SiGmail } from "react-icons/si";
import "./Footer.css";

const Footer = () => {
  return (
    // footer section
    <footer>
      <div className="wrapper">
        <div className="flex between border-btm p-block-2 gap-4">
          <h2>
            Let's <span className="green-text"> Connect</span> There
          </h2>
          <a href="#" className="btn self-end">
            Hire me
          </a>
        </div>

        {/* footer mid-section */}
        <div className="p-block-7 flex flex-start gap-4">
          <div className="footer-wrapper">
            <a href="#" className="logo">
              <span>V</span>Vishnu.
            </a>

            <p className="mt-1">
              I'm experienced web designer with 02+ years in the field my dream
              in work compand with solving any problem and do anything
            </p>

            <div className="flex gap-1 mt-1">
              <a href="#" className="icon-container green-inverse ">
                <FaFacebookF />
              </a>
              <a href="vishnuattri877@gmail.com" className="icon-container green-inverse ">
               <SiGmail />
              </a>
              <a href="https://call.whatsapp.com/video/DhcyaSltMWQTgaPuhhOcKO" className="icon-container green-inverse ">
                <FaWhatsapp />
              </a>
              <a href="https://www.linkedin.com/in/vishnu-attri-9a4875352" className="icon-container green-inverse ">
                <FaLinkedin />
              </a>
            </div>
          </div>

          {/* footer ending section */}

          <ul className="footer-wrapper">
            <li>
              <h6>Navigation</h6>
            </li>
            <li className="mt-1">
              <a href="#" className="link">
                Home
              </a>
            </li>
            <li className="mt-1">
              <a href="#" className="link">
                About me
              </a>
            </li>
            <li className="mt-1">
              <a href="#" className="link">
                Services
              </a>
            </li>
            <li className="mt-1">
              <a href="#" className="link">
                Project
              </a>
            </li>
            <li className="mt-1">
              <a href="#" className="link">
                Contact me
              </a>
            </li>
          </ul>

          <ul className="footer-wrapper">
            <li>
              <h6>Contact</h6>
            </li>
            <li className="mt-1">
              <a href="#" className="link">
                8930545468
              </a>
            </li>
            <li className="mt-1">
              <a href="#" className="link">
                vishnuattri877@gmail.com
              </a>
            </li>
            <li className="mt-1">
              <a href="#" className="link">
                www.vishnurepo.com
              </a>
            </li>
            <li className="mt-1">
              <a href="#" className="link">
                Near AVN School Pelak
                <br />
                (Palwal) - 121102 Haryana
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* footer bottom copyright section  */}
      <div className="copyright">
        <div className="wrapper flex between">
          <p>Copyright &copy; Vishnu. All Rights Reseved</p>
          <p>User Terms & Condition | Privacy Policy</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
