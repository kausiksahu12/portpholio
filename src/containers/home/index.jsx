import React from "react";
import { motion } from "framer-motion";
import { FaLaptopCode, FaBrain } from "react-icons/fa";
import { TbCube } from "react-icons/tb";
import Particles from "react-tsparticles";
import { loadFull } from "tsparticles";
import particlesConfig from "../../particles/particlesConfig";
import PhotoCarousel from "../../components/PhotoCarousel/PhotoCarousel";
import Footer from "../../components/Footer/Footer";
import "./style.scss";
import "../../index.scss";

export default function Home() {
  const handleInit = async (main) => {
    await loadFull(main);
  };

  return (
    <>
      <div className="page-background home-wrapper">
        <Particles id="home-particles" init={handleInit} options={particlesConfig} />

        <div className="home-content">

          {/* LEFT SIDE */}
          <div className="home-left">
            <h1 className="home-name">Kumar Kausik Sahu</h1>

            <h2 className="role-rotate">
              <span className="words">
                <span>Software Developer</span>
                <span>Full Stack Developer</span>
                <span>Frontend Developer</span>
                <span>Java Developer</span>
              </span>
            </h2>
          </div>

          {/* CENTER FLOATING ICONS */}
          <div className="center-icons">
            <motion.div className="icon-box"
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              <FaLaptopCode />
            </motion.div>

            <motion.div className="icon-box"
              animate={{ y: [0, -14, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
            >
              <FaBrain />
            </motion.div>

            <motion.div className="icon-box"
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 3.5, repeat: Infinity }}
            >
              <TbCube />
            </motion.div>
          </div>

          {/* RIGHT SIDE */}
          <div className="home-right">
            <PhotoCarousel />
          </div>

        </div>
      </div>

      {/* ✅ FOOTER IS NOW OUTSIDE THE WRAPPER */}
      <Footer />
    </>
  );
}
