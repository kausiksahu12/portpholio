import React from "react";
import Footer from "../../components/Footer/Footer";
import "./style.scss";

const Resume = () => {
  return (
    <>
      <div className="page-background resume-wrapper">
        <div className="resume-paper">

          <h1 className="resume-name">Kumar Kausik Sahu</h1>

          <p className="resume-contact">
            📞 +91 9692173741 &nbsp;|&nbsp; ✉ sahukumarkausik@gmail.com &nbsp;|&nbsp; 📍 Odisha, India
            <br />
            🔗 linkedin.com/in/kausiksahu
          </p>

          <h2 className="section-title">Career Objective</h2>
          <p className="resume-text">
            Full-Stack Java Developer skilled in Java, Spring Boot, Hibernate, Servlets, JSP, React JS, Angular, and MySQL.
            Experienced in building secure, scalable web applications and RESTful APIs. Seeking to contribute to impactful
            projects in a growth-oriented organization.
          </p>

          <h2 className="section-title">Technical Skills</h2>
          <ul className="resume-list">
            <li><strong>Programming:</strong> Java, Python, C, JavaScript, SQL</li>
            <li><strong>Web Development:</strong> HTML5, CSS3, JSP, Servlets, React JS, Angular</li>
            <li><strong>Databases:</strong> MySQL, Oracle</li>
            <li><strong>Frameworks:</strong> Spring Boot, Hibernate</li>
            <li><strong>Tools:</strong> Git, GitHub, IntelliJ IDEA, Eclipse, VS Code</li>
            <li><strong>Core Expertise:</strong> OOP, DSA, DBMS, REST APIs, Full-Stack Development</li>
          </ul>

          <h2 className="section-title">Projects</h2>

          <p className="project-title">BankPro360 – Online Banking System (Dec 2024 – Apr 2025)</p>
          <ul className="resume-list">
            <li>Developed secure banking with role-based access for 500+ users.</li>
            <li>Implemented secure session management and transaction validation.</li>
            <li>Optimized SQL queries improving system performance by 25%.</li>
          </ul>

          <p className="project-title">ShopEase – E-Commerce Web App (Apr 2024 – Nov 2024)</p>
          <ul className="resume-list">
            <li>Designed shopping, cart, checkout and admin dashboard modules.</li>
            <li>Reduced manual inventory errors by 20% using workflow automation.</li>
          </ul>

          <p className="project-title">TaskBuddy – Task Management Web App (Nov 2023 – Mar 2024)</p>
          <ul className="resume-list">
            <li>Built responsive UI with task priority, filters and offline support.</li>
          </ul>

          <h2 className="section-title">Training & Internships</h2>
          <ul className="resume-list">
            <li>Wipro — Java Full Stack Training</li>
            <li>CTTC — AI & ML Internship</li>
            <li>Kodnest — Java Full Stack (Ongoing)</li>
          </ul>

          <h2 className="section-title">Education</h2>
          <ul className="resume-list">
            <li>B.Tech CSE — GIET University, Gunupur (CGPA: 7.63)</li>
            <li>Intermediate — 84.83%</li>
            <li>Matriculation — 82.16%</li>
          </ul>

        </div>
      </div>
      <Footer />
    </>
  );
};

export default Resume;
