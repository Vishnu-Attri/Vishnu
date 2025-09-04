import React from "react";
import Navbar from "./Components/Navabar/Navbar";
import Hero from "./Components/Hero/Hero";
import Headline from "./Components/Headline/Headline";
import Aboutme from "./Components/Aboutme/Aboutme";
import Service from "./Service/Service";
import Projects from "./Components/Projects/Projects";
import Education from "./Components/Education/Education";
import Testimonial from "./Components/Testimonial/Testimonial";
import Contactme from "./Components/Contactme/Contactme";
import Footer from "./Components/Footer/Footer";

const App = () => {
  return (
    <div>
      <Navbar />
      <Hero />
      <Headline />
      <Service/>
       <Aboutme />
       <Projects/>
       <Headline/>
       <Education/>
       <Headline/>
       <Testimonial/>
       <Contactme/>
       <Headline/>
       <Footer/>
    </div>
  );
};

export default App;
