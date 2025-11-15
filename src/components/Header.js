import React from 'react';
import './Header.css';

function Header() {
  return (
    <header className="header">
      <div className="header-left">
        <span className="name">Dalya Baron</span>
        <span className="title">Astrophysics Research Student</span>
      </div>
      <nav className="header-right">
        <a href="#resume">Resume</a>
        <a href="#research">Research</a>
        <a href="#outreach">Outreach</a>
        <a href="#personal">Personal</a>
      </nav>
    </header>
  );
}

export default Header;