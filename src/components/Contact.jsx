import React from "react";
import { toast, Toaster } from "react-hot-toast";

function Contact() {
  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData(e.target);
    formData.append("access_key", "ff48d64c-245a-4cfa-8aa2-1b590a317ae1"); // Replace with your Web3Forms API Key

    // Show loading toast
    const loadingToast = toast.loading("Sending message...");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });

      const result = await response.json();

      toast.dismiss(loadingToast); // Remove loading toast

      if (result.success) {
        toast.success("Message sent successfully!");
        e.target.reset();
      } else {
        toast.error("Failed to send message. Please try again.");
      }
    } catch (error) {
      toast.dismiss(loadingToast);
      toast.error("Something went wrong. Please try again.");
    }
  };

  return (
    <div id="contact">
      {/* Toaster for notifications */}
      <Toaster position="top center" reverseOrder={false} />

      <div className="container">
        <div className="row">
          <div className="contact-left">
            <h1 className="sub-title">Contact Me</h1>
            <p>
              <i className="fa-solid fa-paper-plane"></i> contact@rakshaa2251@gmail.com
            </p>
            <div className="social-icons">
              <a href="#"><i className="fab fa-facebook"></i></a>
              <a href="#"><i className="fab fa-twitter-square"></i></a>
              <a href="#"><i className="fab fa-instagram"></i></a>
              <a href="#"><i className="fab fa-linkedin"></i></a>
            </div>
          </div>

          <div className="contact-right">
            <form onSubmit={handleSubmit}>
              <input type="text" name="name" placeholder="Enter your Name" required />
              <input type="email" name="email" placeholder="Your email" required />
              <textarea name="message" id="textarea" rows="6" placeholder="Your message" required></textarea>
              <button type="submit" className="btn btn2">Submit</button>
            </form>
          </div>
        </div>
      </div>

      <div className="copyright">
        <p>&copy; 2025 Raksha. All rights reserved. Designed & developed by Raksha.</p>
      </div>
    </div>
  );
}

export default Contact;
