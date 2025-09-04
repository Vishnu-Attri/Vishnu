import React from "react";
import { RiGraduationCapFill } from "react-icons/ri";
import {BsSuitcaseLgFill} from 'react-icons/bs'
import "./Education.css";

const Education = () => {
  const Card = (props) => {

    // Education header
    return (
      <div className="card mt-5 design">
        <div className="flex gap-1 p-bottom-1 border-btm">
          <div className="icon-container green-inverse">{props.icon}</div>
          <h3>{props.title}</h3>
        </div>

     {/* Education  section */}
        <div className="mt-2">
          {props.Item.map((education) => {
            return (
              <div className="flex between mt-2">
                <div className="">
                  <span className="sub-text">{education.Institute}</span>
                  <p>{education.Subtitle}</p>
                </div>
                <div className="list">{education.date}</div>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  return (
    <section >
      {/* Education content section */}
      <div className="wrapper p-block-9 border-btm Education">
        <div className="text-center middle "key={education.id}>
          <span
            className="sub-text overlay-text middle"
            datatype="Education & Work"
          >
            Education & work
          </span>
          <h2>
            My
            <span className="green-text"> Academic &
              <br /> Professional
            </span>
            Journey
          </h2>
        </div>

        <div className="flex gap-2">
          <Card
            Item={education}
            title="Education"
            icon={<RiGraduationCapFill/>}
          />
          <Card
            Item={workexperince}
            title="Work Experience"
            icon={<BsSuitcaseLgFill/>}
          />
        </div>
      </div>
    </section>
  );
};

export default Education;

// Education input section from Array

const education = [
  {
    id: 1,
    Institute: "SVVM School",
    Subtitle: "12th",
    date: "2021-2022",
  },
  {
    id: 2,
    Institute: "GGDSD College",
    Subtitle: "BCA",
    date: "2022-2025",
  },
   {
    id: 1,
    Institute: "Future it Institute",
    Subtitle: "Frontend Devlopment",
    date: "2024-2025",
  },
];

const workexperince = [
   {
    id: 2,
    Institute: "Self-Employed",
    Subtitle: "Computer Basics",
    date: "2020-2021",
  },
  {
    id: 1,
    Institute: "NGF Technical Skill ",
    Subtitle: "Frontend Designer",
    date: "2022-2023",
  },
   {
    id: 1,
    Institute: "Future it Institute",
    Subtitle: "Desiner",
    date: "2023-2024",
  },
];
