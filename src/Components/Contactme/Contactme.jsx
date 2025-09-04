import React from "react";
import {FaFacebookF, FaLinkedin, FaWhatsapp} from 'react-icons/fa'
import { SiGmail } from "react-icons/si";
import './Contactme.css';

const Contactme = () => {
  return (
    // Education Content section
    <section>
      <div className="wrapper p-block-9">
        <div className="text-center middle ">
          <span className="sub-text overlay-text middle" datatype="Contact me">
            Contact me
          </span>
          <h2>
            Let's Talk For
            <span className="green-text"> Your
              <br /> Next Project
            </span>
          </h2>
        </div>

        <div className="flex gap-5 mt-5">
          <form>
            {/* Contact me enter username and email section */}
              <div className="flex gap-2">
                  <div className="input-container">
                    <label htmlFor="name">Your Name</label>
                    <input type="text" id="name" name="name" required autoComplete="off" placeholder="Ex: John Doe" className="input-field" />
                  </div>
                  <div className="input-container">
                    <label htmlFor="email"> Email</label>
                    <input type="email" id="email" name="email" required autoComplete="off" placeholder="example@gmail.com" className="input-field" />
                  </div>
              </div>
              {/* Contactme Enter mobile section */}
              <div className="flex gap-2 mt-1">
                  <div className="input-container">
                    <label htmlFor="phone">Phone</label>
                    <input type="telephone" id="phone" name="phone" required autoComplete="off" placeholder="Enter phone number" className="input-field" />
                  </div>
                  {/* Contactme Select you interet design section */}
                  <div className="input-container">
                    <label htmlFor="interest">I'm Interested</label><br/>
                    <select name="Interest" id="Interest" defaultValue="Select" className="input-field select">
                      <option value="Select"disabled>Select</option>
                      <option value="Canada">Website Design</option>
                      <option value="Spain">UI/UX Design</option>
                      <option value="UAE">App Design</option>
                    </select>
                  </div>
                  </div>
                  {/* Contactme Select Budget range section */}
                <div className="flex gap-1 mt-1">
                    <div className="input-container">
                    <label htmlFor="range">Budge Range(USD)*</label><br/>
                    <select name="range" id="range" defaultValue="Select" className="input-field select">
                      <option value="Select"disabled>Select</option>
                      <option value="Canada">$100-500</option>
                      <option value="Spain">$500-1000</option>
                      <option value="UAE">$1000+</option>
                    </select>
                  </div>

                {/* Contactme Select country Section */}
                  <div className="input-container">
                    <label htmlFor="country">Country</label><br/>
                    <select name="country" id="country" defaultValue="Select" className="input-field select">
                      <option value="Select"disabled>Select</option>
                      <option value="Canada">Canada</option>
                      <option value="Spain">Spain</option>
                      <option value="UAE">UAE</option>
                    </select>
                  </div>
                </div>

              {/* Contact me send message section */}
                <div className="mt-1">
                  <label htmlFor="message">Your Message</label><br/>
                  <textarea name="message" id="message" placeholder="Enter you here..." required className="input-field" rows={9}>

                  </textarea>
                </div>
                <div className="mt-1">
                  <a href="#" className="btn">Send Message</a>
                </div>
          </form>

{/* Contact me Address section */}
          <div className="Info">
            <div className="detail gap-4">
              <div>
                <h6>Address</h6>
                <p>Near AVN School Pelak <br/>
                (Palwal)- 121102</p>
              </div>
              <div>
                <h6>Contact</h6>
                <p>Phone: 8930545468 <br/>
                  Email: vishnuattri671@gmail.com</p>
              </div>
              <div>
                <h6>Time</h6>
                <p>Monday-Friday:  10:00 - 08:00 <br/>
                  Saturday-Sunday: 10:00 - 06:00 </p>
              </div>
            </div>

            {/* social-me-icon-container */}
            <div className="bg-header">
              <h5>Stay Conected</h5>
              <div className="flex gap-1 mt-1">
                <a href="#" className="icon-container black-inverse ">
                  <FaFacebookF/>
                </a>
                <a href="vishnuattri877@gmail.com" className="icon-container black-inverse ">
                  <SiGmail />
                </a>
                <a href="https://call.whatsapp.com/video/DhcyaSltMWQTgaPuhhOcKO" className="icon-container black-inverse ">
                  <FaWhatsapp/>
                </a>
                <a href="https://www.linkedin.com/in/vishnu-attri-9a4875352" className="icon-container black-inverse ">
                  <FaLinkedin/>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contactme;
