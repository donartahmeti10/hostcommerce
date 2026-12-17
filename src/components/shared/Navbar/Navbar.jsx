import React, { useState, useEffect } from "react";
import "./navbar.scss";
import { Link } from "react-router-dom";
import { MdKeyboardArrowDown } from "react-icons/md";
import { CiSearch } from "react-icons/ci";
import { AiOutlineMenu } from "react-icons/ai";
import MobileNav from "./Mobilenav";
import { FormattedMessage } from "react-intl";
import Features from "./Megamenu/Features";
import Resources from "./Megamenu/Resources";
import Solution from "./Megamenu/Solution";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [showSidebar, setShowSidebar] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const handleScroll = () => {
      const scrollHeight = window.pageYOffset;
      setIsScrolled(scrollHeight > 25 ? true : false);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={isScrolled ? "nav-scroll" : ""}>
      <div className="box">
        <div className="nav-logo"></div>
        <Link onClick={() => {
          setActive("");
          window.scrollTo(0, 0);
        }} to="/" className="host">
          <FormattedMessage id="nav-text1" defaultMessage="Hostcommerce" />
        </Link>
      </div>

      <div className="nav-links">
        <div className="nav-link">
          <Link to="/" className="nav2-link">
            <p>
              <FormattedMessage id="nav-text2" />
            </p>
            <MdKeyboardArrowDown className="arrow1" />
          </Link>
          <Features />
        </div>

        <div className="nav-link">
          <Link to="/" className="nav2-link">
            <p>
              <FormattedMessage id="nav-text3" />
            </p>
            <MdKeyboardArrowDown className="arrow1" />
          </Link>
          <Solution />
        </div>
        <div className="nav-link">
          <Link to="/pricing" className="nav2-link">
            <p>
            <FormattedMessage id="nav-text4"  />
            </p>
          </Link>
        </div>
        <div className="nav-link">
          <Link to="/" className="nav2-link">
            <p>
              <FormattedMessage id="nav-text5" />
            </p>
            <MdKeyboardArrowDown className="arrow1" />
          </Link>
          <Resources />
        </div>
        <div className="nav-link">
          <Link to="/" className="nav2-link">
            <p>
              {" "}
              <FormattedMessage id="nav-text6" />
            </p>
            <MdKeyboardArrowDown className="arrow1" />
          </Link>
        </div>
        <div className="nav-link">
          <Link to="/" className="nav2-link">
            <p>
            <FormattedMessage id="nav-text7"  />
            </p>
          </Link>
        </div>
        <div className="nav-link">
          <Link to="/contact" className="nav2-link">
            <p>
            <FormattedMessage id="nav-text8" />
            </p>
          </Link>
        </div>
      </div>

      <div className="nav-right">
        <CiSearch />
        <Link to="/" className="first-button">
          <FormattedMessage id="login" />
        </Link>
        <Link to="/" className="btn ">
          <FormattedMessage id="signup" />
        </Link>
      </div>
      {showSidebar ? (
        <MobileNav closeSidebar={() => setShowSidebar(false)} />
      ) : null}
      <button className="menu-button" onClick={() => setShowSidebar(true)}>
        <AiOutlineMenu />
      </button>
    </nav>
  );
};

export default Navbar;
