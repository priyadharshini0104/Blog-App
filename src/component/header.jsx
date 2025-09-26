import React from "react";
import "../component/css/header.css";

function Header() {
  return (
    <header className="header">
      <div className="logo">Foodie Paradise</div>
      <nav className="nav">
        <ul>
          <li><a href="#hero">Home</a></li>
          <li><a href="#blogs">Blogs</a></li>
          <li><a href="#footer">Contact</a></li>
        </ul>
      </nav>
    </header>
  );
}

export default Header;
