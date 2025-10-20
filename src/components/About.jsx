import React, { useState } from "react";
import aboutImage from "../assets/images/about-me.png";

function About() {
  const [activeTab, setActiveTab] = useState("skills");

  return (
    <div id="about">
      <div className="container">
        <div className="row">
          <div className="about-col-1">
            <img src={aboutImage} height="450" alt="About Me" />
          </div>
          <div className="about-col-2">
            <h1 className="sub-title">About Me</h1>
            <p>
              Hi, I'm Raksha - an aspiring Frontend Developer building
              my skills in HTML, CSS, JavaScript and React.js. I'm passionate about
              transforming ideas into clean, responsive websites and love the
              challenge of solving problems through code.
            </p>
            <p>
              I'm currently seeking roles where I can
              grow while contributing to real projects. My goal is to
              continuously learn, collaborate with others and build meaningful
              digital experiences.
            </p>
            <p>
              Beyond the screen, you'll usually find me exploring new coding
              projects, refining my skills or just geeking out over interactive
              features.
            </p>

            <div className="tab-titles">
              <p
                className={`tab-links ${activeTab === "skills" ? "active-link" : ""}`}
                onClick={() => setActiveTab("skills")}
              >
                Skills
              </p>
            </div>

            <div
              className={`tab-contents ${activeTab === "skills" ? "active-tab" : ""}`}
              id="skills"
            >
              <ul>
                <li>
                  <span>HTML</span>
                  <br />
                  Semantic, structured markup for building accessible and
                  SEO-friendly web pages
                </li>
                <li>
                  <span>CSS</span>
                  <br />
                  Styling and layout techniques to create responsive, modern
                  designs.
                </li>
                <li>
                  <span>JavaScript</span>
                  <br />
                  Adds interactivity and dynamic behavior to websites using
                  modern syntax and best practices.
                </li>
                <li>
                  <span>React.js</span>
                  <br />
                  Component-based architecture for building dynamic, reusable,
                  and interactive user interfaces.
                </li>
                <li>
                  <span>Responsive Design</span>
                  <br />
                  Ensures websites look great and work well on all screen sizes
                  and devices.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;
