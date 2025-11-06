import React from "react";
import { FaGithub, FaLinkedin, FaEnvelope, FaPhoneAlt, FaMapMarkerAlt } from "react-icons/fa";
import Footer from "../../components/Footer/Footer";
import "./style.scss";
import "../../index.scss";

const Contact = () => {
  return (
    <>
      <div className="page-background contact-wrapper">

        <h1 className="contact-title">Contact Me</h1>

        <div className="contact-container">

          {/* Left Info Section */}
          <div className="contact-info">
            <p><FaPhoneAlt /> &nbsp; +91 9692173741</p>
            <p><FaEnvelope /> &nbsp; sahukumarkausik@gmail.com</p>
            <p><FaMapMarkerAlt /> &nbsp; Odisha, India</p>

            <div className="contact-socials">
              <a href="https://github.com/kausiksahu12" target="_blank">
                <FaGithub />
              </a>

              <a href="https://linkedin.com/in/kausiksahu" target="_blank">
                <FaLinkedin />
              </a>
            </div>
          </div>

          {/* Contact Form */}
          <form className="contact-form">
            <input type="text" placeholder="Your Name" required />
            <input type="email" placeholder="Your Email" required />
            <textarea rows="5" placeholder="Your Message..." required></textarea>
            <button type="submit">Send Message</button>
          </form>

        </div>
      </div>

      <Footer />
    </>
  );
};

export default Contact;
