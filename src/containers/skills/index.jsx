import React from "react";
import { motion } from "framer-motion";
import {
  FaJava, FaReact, FaHtml5, FaCss3Alt, FaGithub, FaPython
} from "react-icons/fa";
import { SiSpringboot, SiHibernate, SiMysql, SiJavascript, SiC } from "react-icons/si";
import PhotoCarousel from "../../components/PhotoCarousel/PhotoCarousel";
import Footer from "../../components/Footer/Footer";
import "./style.scss";
import "../../index.scss";

const floatingSkills = [
  { name: "Java", icon: <FaJava /> },
  { name: "Spring Boot", icon: <SiSpringboot /> },
  { name: "Hibernate", icon: <SiHibernate /> },
  { name: "MySQL", icon: <SiMysql /> },
  { name: "React JS", icon: <FaReact /> },
  { name: "JavaScript", icon: <SiJavascript /> },
  { name: "HTML", icon: <FaHtml5 /> },
  { name: "CSS", icon: <FaCss3Alt /> },
  { name: "Git & GitHub", icon: <FaGithub /> },
  { name: "Python", icon: <FaPython /> },
  { name: "C Language", icon: <SiC /> }
];

const progressSkills = [
  { name: "Java", percentage: 85 },
  { name: "Spring Boot", percentage: 85 },
  { name: "Hibernate", percentage: 80 },
  { name: "MySQL", percentage: 75 },
  { name: "React JS", percentage: 85 },
  { name: "JavaScript", percentage: 80 },
  { name: "Python", percentage: 70 }
];

const Skills = () => {
  return (
    <>
      <div className="skills-wrapper">

        <h1 className="skills-title">SKILLS</h1>

        <div className="skills-area">

          {/* LEFT SIDE FLOATING ANIMATION */}
          <div className="float-skill-box">
            {floatingSkills.map((skill, index) => (
             <motion.div
  key={index}
  className="float-item"
  animate={{
    x: [0, Math.random() * 40 - 20, 0],
    y: [0, Math.random() * 40 - 20, 0],
  }}
  transition={{
    duration: 6 + index * 0.5,
    repeat: Infinity,
    ease: "easeInOut"
  }}
>

                {skill.icon}
                <span>{skill.name}</span>
              </motion.div>
            ))}
          </div>

          {/* RIGHT SIDE PROGRESS BARS */}
          <div className="progress-section">
            {progressSkills.map((skill, index) => (
              <div key={index} className="progress-item">
                <span className="label">{skill.name}</span>
                <div className="bar">
                  <motion.div
                    className="fill"
                    initial={{ width: "0%" }}
                    animate={{ width: `${skill.percentage}%` }}
                    transition={{ duration: 2 }}
                  />
                </div>
                <span className="percentage">{skill.percentage}%</span>
              </div>
            ))}
          </div>

        </div>
      </div>
      <Footer />
    </>
  );
};

export default Skills;
