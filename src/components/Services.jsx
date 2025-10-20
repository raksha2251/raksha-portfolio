import React from "react";

function Services() {
  return (
    <div id="services">
      <div className="container">
        <h1 className="sub-title">My Services</h1>
        <div className="services-list">
          <div>
            <i className="fa-solid fa-laptop-code"></i>
            <h2>Static Website Development</h2>
            <p>
              Building responsive, fast-loading websites using HTML, CSS, and
              JavaScript — perfect for landing pages, personal sites, and
              business pages.
            </p>
          </div>
          <div>
            <i className="fa-brands fa-codepen"></i>
            <h2>Website Redesign / Revamp</h2>
            <p>
              Modernizing outdated websites with clean code, fresh layouts, and
              mobile responsiveness.
            </p>
          </div>
          <div>
            <i className="fa-solid fa-maximize"></i>
            <h2>Responsive Layouts</h2>
            <p>
              Designing layouts that adapt to mobile, tablet, and desktop
              devices for seamless user experience.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Services;
