import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";

import {
  FaBars,
  FaReact,
  FaLaptopCode,
  FaBrain,
  FaGlobe,
  FaPuzzlePiece,
  FaCog,
} from "react-icons/fa";
import { TbCube } from "react-icons/tb";
import { GiMolecule } from "react-icons/gi";
import { HiX } from "react-icons/hi";

import profilePhoto from "../../assets/photos/photo1.jpg";
import "./style.scss";

const techIcons = [
  <FaLaptopCode key="1" />,
  <FaBrain key="2" />,
  <TbCube key="3" />,
  <FaGlobe key="4" />,
  <FaPuzzlePiece key="5" />,
  <GiMolecule key="6" />,
  <FaCog key="7" />,
];

// random pleasant color palette
const generatePalette = (count = 55) => {
  const arr = [];
  for (let i = 0; i < count; i++) {
    const h = Math.round((i * 137.5) % 360);
    arr.push(`hsl(${h}, 75%, 55%)`);
  }
  return arr;
};

// contrast helper
const contrastColor = (hex) => {
  const c = hex.replace("#", "");
  const r = parseInt(c.slice(0, 2), 16);
  const g = parseInt(c.slice(2, 4), 16);
  const b = parseInt(c.slice(4, 6), 16);
  return (0.299 * r + 0.587 * g + 0.114 * b) > 150 ? "#000" : "#fff";
};

const navItems = [
  { label: "HOME", to: "/" },
  { label: "ABOUT", to: "/about" },
  { label: "SKILLS", to: "/skills" },
  { label: "RESUME", to: "/resume" },
  { label: "PORTFOLIO", to: "/portfolio" },
  { label: "CONTACT", to: "/contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [palette] = useState(generatePalette(55));
  const [idx, setIdx] = useState(0);
  const location = useLocation();

  useEffect(() => {
    const t = setInterval(() => setIdx((i) => (i + 1) % palette.length), 2500);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    document.documentElement.style.setProperty("--dynamic-nav-color", palette[idx]);
    document.documentElement.style.setProperty("--dynamic-nav-contrast", contrastColor(palette[idx]));
  }, [idx, palette]);

  return (
    <nav className="navbar">

      {/* LEFT SECTION */}
      <div className="navbar-left">
        {/* ✅ Floating React Logo (very slow subtle movement) */}
        <div className="floating-react-logo">
          <FaReact />
        </div>

        {/* Navbar Links */}
        <ul className={`nav-menu ${open ? "open" : ""}`}>
          {navItems.map((item, i) => (
            <li key={i} className={`nav-item ${location.pathname === item.to ? "active" : ""}`}>
              <Link to={item.to} className="nav-link" onClick={() => setOpen(false)}>
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>

      {/* RIGHT SECTION */}
      <div className="navbar-right">

        {/* ✅ Smooth left→right continuous scroll icons */}
        <div className="tech-scroll">
          {techIcons.map((icon, i) => (
            <span key={i} className="tech-icon">{icon}</span>
          ))}
        </div>

        {/* Profile Photo */}
        <div className="hexagon">
          <img src={profilePhoto} alt="profile" />
        </div>

        {/* Mobile menu */}
        <div className="hamburger" onClick={() => setOpen(!open)}>
          {open ? <HiX size={28} /> : <FaBars size={28} />}
        </div>
      </div>
    </nav>
  );
}
