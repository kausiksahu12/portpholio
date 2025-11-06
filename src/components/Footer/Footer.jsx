import React from "react";
import "./Footer.scss";

export default function Footer() {
  return (
    <footer className="main-footer">
      <div className="footer-content">
        <p>© {new Date().getFullYear()} Kumar Kausik Sahu — All Rights Reserved.</p>
      </div>
    </footer>
  );
}
