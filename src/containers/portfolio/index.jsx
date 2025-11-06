import React from "react";
import { FaJava, FaReact, FaDatabase, FaShoppingCart, FaTasks, FaMoneyCheckAlt } from "react-icons/fa";
import Footer from "../../components/Footer/Footer";
import "./style.scss";
import "../../index.scss";

const Portfolio = () => {
  const projects = [
    {
      title: "BankPro360 – Online Banking System",
      icon: <FaMoneyCheckAlt />,
      description:
        "A secure online banking application that allows users to manage accounts, transfer funds, and view transaction history. Includes role-based authentication, admin panel, and optimized SQL queries.",
      tech: ["Java", "JSP", "Servlet", "MySQL", "JDBC"],
    },

    {
      title: "ShopEase – E-Commerce Web App",
      icon: <FaShoppingCart />,
      description:
        "A full-featured shopping platform with product listings, cart system, checkout, and admin dashboard. Reduced inventory errors and enhanced user shopping experience.",
      tech: ["React", "Node / Java", "SQL", "REST API"],
    },

    {
      title: "TaskBuddy – Task Management App",
      icon: <FaTasks />,
      description:
        "A minimal productivity tool to create, track, and prioritize tasks with reminders and offline support.",
      tech: ["React", "JavaScript", "LocalStorage"],
    },
  ];

  return (
    <>
      <div className="page-background portfolio-wrapper">
        <h1 className="portfolio-title">Portfolio</h1>

        <div className="portfolio-grid">
          {projects.map((project, index) => (
            <div className="card" key={index}>
              <div className="card-icon">{project.icon}</div>
              <h2 className="card-title">{project.title}</h2>
              <p className="card-description">{project.description}</p>

              <div className="tech-row">
                {project.tech.map((t, i) => (
                  <span className="tech-badge" key={i}>{t}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <Footer />
    </>
  );
};

export default Portfolio;
