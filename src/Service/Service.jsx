import React from "react";
import {  FaPenRuler } from "react-icons/fa6";
import { FaPenNib,FaArrowRight, FaLaptopCode } from "react-icons/fa";
import "./Service.css";

const Service = () => {
    // Services output section

  const renderServiceData = serviceData.map(service => {
    return(
      <div className="card design">
        <span className="service-icon">
          {service.icon} </span>
          <h4 className="m-block-1">{service.title}</h4>
          <p className="m-block-1 hide-text">{service.description}</p>
       <a href="#"className="link">Learn More
        &nbsp;
        <FaArrowRight className="arrow green-text"/>
       </a>
      </div>
    )
  })

  return (

    // Service content section

    <section>
      <div className="wrapper p-block-9  border-btm">
        <div className="flex between gap-4">
          <div>
            <span className="sub-text overlay-text " datatype="Services">
              My Specialization
            </span>
            <h2>
              <span className="green-text">Service </span> I Provide
            </h2>
          </div>

          <a href="#" className="btn self-end">
            All Servics
          </a>
        </div>

        <div className="flex gap-2 mt-5">
          {renderServiceData}
        </div>
      </div>
    </section>
  );
};

export default Service;

// Services input section from array

const serviceData = [
  {
    id: 1,
    title: "UI/UX Design",
    description:
      "I offer professtional UI/Ux design service that blend asthetics with functionality, creating intulitive ,user-frindly interface I offer professtional UI/Ux design service that blend asthetics with functionality, creating intulitive",
    icon: <FaPenRuler />,
  },
  {
    id: 2,
    title: "App Design",
    description:
      "I offer professtional UI/Ux design service that blend asthetics with functionality, creating intulitive ,user-frindly interface I offer professtional UI/Ux design service that blend asthetics with functionality, creating intulitive",
    icon: <FaPenNib />,
  },
  {
    id: 3,
    title: "Website Design",
    description:
      "I offer professtional UI/Ux design service that blend asthetics with functionality, creating intulitive ,user-frindly interface I offer professtional UI/Ux design service that blend asthetics with functionality, creating intulitive",
    icon: <FaLaptopCode />,
  },
];
