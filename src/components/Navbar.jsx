import React, { useState } from "react";
import logo from "../assets/images/logo.png";

function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav id="navbar">
      <img src={logo} alt="logo" className="logo" />
      <ul id="sidemenu" style={{ right: open ? "0" : "-200px" }}>
        <li><a href="#header">Home</a></li>
        <li><a href="#about">About</a></li>
        <li><a href="#services">Services</a></li>
        <li><a href="#portfolio">Portfolio</a></li>
        <li><a href="#contact">Contact</a></li>
        <i
          className="fa-solid fa-circle-xmark"
          onClick={() => setOpen(false)}
        ></i>
      </ul>
      <i className="fa-solid fa-bars" onClick={() => setOpen(true)}></i>
    </nav>
  );
}

export default Navbar;
