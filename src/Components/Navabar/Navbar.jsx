import React, { useEffect, useState } from "react";
import { FiSun } from "react-icons/fi";
import { FaBarsStaggered, FaXmark } from "react-icons/fa6";
import {IoMoonOutline} from 'react-icons/io5'
import "./Navbar.css";

const Navbar = () => {
  const [isMenuActive, setIsMenuActive] = useState(false);
  const toggleMenu = () => {
    setIsMenuActive(!isMenuActive);
  }

  //light theme and dak theme section

  const [theme,setTheme] = useState('dark');
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  },[theme]) 

    const toggleTheme = () => {
      setTheme(prev =>(prev === 'dark' ? 'light' : 'dark'));
    }

    //  Navbar-section
  return (
    <header>
      <nav className="flex between wrapper navbar">
        <a href="#" className="logo">
          <span>V</span>Vishnu.
        </a>

        {/* Deskto-menu section*/}

        <ul className="flex gap-2 desktop-menu">
          <li>
            <a href="#" className="link">
              Home
            </a>
          </li>
          <li>
            <a href="#" className="link">
              Services
            </a>
          </li>
          <li>
            <a href="#" className="link">
              About
            </a>
          </li>
          <li>
            <a href="#" className="link">
              Project
            </a>
          </li>
          <li>
            <a href="#" className="link">
              Contact me
            </a>
          </li>
        </ul>

      {/* nav-btn-section */}
        <div className="flex gap-2 nav-action">
          <a href="#" className="icon-container" onClick={toggleTheme}>
         {theme === "dark" ? <FiSun/> : <IoMoonOutline/>}
          </a>
          <a href="#" className="btn">
            Let's talk
          </a>
          <a href="#" className="hamburger" onClick={toggleMenu}>
         {isMenuActive ? <FaXmark/> :  <FaBarsStaggered/>}
          </a>
        </div>

      {/* mobile menu-section */}
        <ul className={`mobile-menu ${isMenuActive ? 'mobile-menu-active': null}`}
        >
          <li>
            <a href="#" className="link">
              Home
            </a>
          </li>
          <li>
            <a href="#" className="link">
              Services
            </a>
          </li>
          <li>
            <a href="#" className="link">
              About me
            </a>
          </li>
          <li>
            <a href="#" className="link">
              Project
            </a>
          </li>
          <li>
            <a href="#" className="link">
              Contact me
            </a>
          </li>
          <li>
            <a href="#" className="btn">
              Let's talk
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
};

export default Navbar;
