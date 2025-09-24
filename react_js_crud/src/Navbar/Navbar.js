import React, { useState } from "react";
import { Link } from "react-router-dom";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false); // State for mobile menu toggle

  const   s   =   'g'

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };
  return (
    <nav>
      <div>
        <div className="navbar">My Website</div>
        <div className="navbar">
          <ul>
            <Link to="/">Home</Link>
            <Link to="/about-us">AboutUs</Link>
            <Link to="/contact-us"> ContactUs</Link>
            <Link to="/Student"> Student</Link>
          </ul>
        </div>
      </div>
      {/* <div className="hamburger" onClick={toggleMenu}>
        <div className="line"></div>
        <div className="line"></div>
        <div className="line"></div>
        <div className="line"></div>
      </div> */}
    </nav>
  );
}
export default Navbar;
