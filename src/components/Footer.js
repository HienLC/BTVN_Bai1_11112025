import React from 'react';
import './Footer.css';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-links">
        <div className="footer-item">
          <strong>Email</strong>
          <p>dalyabaron[at]gmail.com</p>
        </div>
        <div className="footer-item">
          <strong>Github</strong>
          <p>https://github.com/dalyab/</p>
        </div>
        <div className="footer-item">
          <strong>ADAMS fellow</strong>
          <p>https://adams.academy.ac.il/</p>
        </div>
      </div>
      <div className="copyright">
        © 2025 by Name Here. Proudly created with **React JS**.
      </div>
    </footer>
  );
}

export default Footer;