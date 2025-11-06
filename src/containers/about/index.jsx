import React from "react";
import PhotoCarousel from "../../components/PhotoCarousel/PhotoCarousel";
import Footer from "../../components/Footer/Footer";
import "./style.scss";
import "../../index.scss";

const About = () => {
  return (
    <div className="page-background about-wrapper">

      <div className="about-content">
        <div className="about-left">
          <h1>About Me</h1>

          <p>
            Hi! I'm <strong>Kumar Kausik Sahu</strong>, a passionate and detail-oriented <strong>Full Stack Java & Software Developer. </strong>
             I specialize in building secure, scalable, and user-friendly web applications using
            Java, Spring Boot, Hibernate, Servlets, JSP, React JS, and MySQL.

            I enjoy transforming complex problems into clean, efficient solutions.
            My focus is on writing maintainable code, optimizing performance, and creating intuitive user experiences.
            I love working across the full development lifecycle—from backend logic and database design to front-end interfaces and deployment.

            I continuously learn new technologies and best practices to improve my craft, and I enjoy collaborating with teams to bring ideas to life.
          </p>

          <p>
            I enjoy turning ideas into meaningful digital products.
            Whether I'm building end-to-end banking systems, e-commerce platforms, 
            or interactive task management applications, I emphasize clean architecture, 
            efficient database structures, and smooth, intuitive user experiences throughout 
            the development process.
          </p>

          <p>
            I believe in continuous learning and collaboration. 
            Every project is an opportunity for me to grow, innovate, and deliver value.
          </p>

          <p className="highlight">
            <strong>Tech Stack:</strong> Java • Python • Spring Boot • Hibernate • Servlets • JSP • React JS • MySQL • Git 
          </p>
        </div>

        <div className="about-right">
          <PhotoCarousel />
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default About;
