import React from "react";
import project1 from "../assets/images/project1.png"; // Portfolio Website
import project2 from "../assets/images/project2.png"; // Tech Agency
import project3 from "../assets/images/project3.png"; // Focused Habits Website

function Portfolio() {
  const projects = [
    {
      name: "Portfolio Website",
      description:
        "A personal single-page React.js app showcasing skills, projects, and contact information using reusable components and custom styling.",
      image: project1,
      link: "https://rakshaaportfolio.netlify.app/",
    },
    {
      name: "Tech Agency",
      description:
        "Modern responsive React.js website featuring reusable components, theme toggle, custom cursor animations, and interactive sections demonstrating professional UI/UX design.",
      image: project2,
      link: "https://tech-agency-2025.netlify.app/",
    },
    {
      name: "Focused Habits Website",
      description:
        "A fully custom React.js productivity app for tracking daily habits with interactive stats and light/dark theme toggle.",
      image: project3,
      link: "https://focused-habits.netlify.app/",
    },
  ];

  return (
    <div id="portfolio">
      <div className="container">
        <h1 className="sub-title">My Work</h1>
        <div className="work-list">
          {projects.map((project, index) => (
            <div className="work" key={index}>
              <img
                src={project.image}
                alt={project.name}
                className="project-image"
              />
              <div className="layer">
                <h3>{project.name}</h3>
                <p>{project.description}</p>
                <a href={project.link}
                   target="_blank"
                   rel="noopener noreferrer"
                >
                  <i className="fa-solid fa-up-right-from-square"></i>
                </a>
              </div>
            </div>
          ))}
        </div>
        <a href="#" className="btn">
          See more
        </a>
      </div>
    </div>
  );
}

export default Portfolio;
