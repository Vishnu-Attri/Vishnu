import React from "react";
import Project1 from '../../assets/project1.jpg'
import Project2 from '../../assets/project2.jpg'
import Project3 from '../../assets/project3.jpg'
import {FaArrowRight} from 'react-icons/fa'
import './Projects.css'

const Projects = () => {
  
  // project section

  const renderProjectData = ProjectData.map(project => {
    return(
      // project output section
      <div className=" flex card project gap-2">
        <div className="project-image">
          <img src={project.image}/>
        </div>
        <div className="project-content">

        <ul className="flex gap-1">
          {project.tech.map(technology => {
            return(
              <li key={technology.id} className="list">{technology.list}</li>
            )
          })}
        </ul>

            <h3 className="mt-2">{project.title}</h3>
            <p className="para">{project.description}</p>
            
            <a href="#" className="icon-container rotate">
              <FaArrowRight />
            </a>
        </div>
      </div>
    )
  })

  return (
    // project content section
    <section>
      <div className="wrapper p-block-9">
        <div className="flex between gap-2">
          <div>
            <span className="sub-text overlay-text " datatype="my portfolio">
              My portfolio
            </span>
            <h2>
              Let's Have look at <br />
              <span className="green-text">My Portfolio</span>
            </h2>
          </div>

          <a href="#" className="btn self-end">
            View Project
          </a>
        </div>

        <div className="flex gap-2 mt-5 column">
          {renderProjectData}
        </div>
      </div>
    </section>
  );
};

export default Projects;

// project data input section

const ProjectData = [
  {
    id: 1,
    title: "Smart Finacial Dashboard for Digital Managment",
    description:
      "A modern, user-frindly dashboard for tracking income, expenses,analytics,and card quick transfer and activity sumarie",
    image: Project1,
    tech: [
      {
        id: 1,
        list: "React js ",
      },
      {
        id: 2,
        list: "Html ",
      },
      {
        id: 3,
        list: "Bootstarp",
      },
    ],
  },
  {
    id: 2,
    title: "Modern VPN App Interface for secure Connectivity",
    description:
      "A sleek VPN mobile interface offering server selection, speed monitoring, and premium subscription",
    image: Project2,
    tech: [
      {
        id: 1,
        list: "HTML",
      },
      {
        id: 2,
        list: "CSS",
      },
      {
        id: 3,
        list: "Java Script",
      },
    ],
  },
  {
    id: 3,
    title: "Fruit Juice Ordering App with Elegant Interface",
    description:
      "A vibrant mobile app for browsing, selection and ordering delicious fruit juice with detailed product information and customer review",
    image: Project3,
    tech: [
      {
        id: 1,
        list: "HTML"
      },
      {
        id: 2,
        list: "CSS",
      },
      {
        id: 3,
        list: "Bootstrap",
      },
    ],
  },
];
