import React from "react";
import "./mobilenav.scss";
import { Link } from "react-router-dom";
import { CgClose } from "react-icons/cg";
import { FormattedMessage } from "react-intl";
import { BiSearch } from "react-icons/bi";



const Mobilenav = (props) => {


  return (
    <div className="mobile-nav">
      <div className="sidebar">
        <div className="logo-container">
          <div className="mobilenav">
          <div className="nav-logo"></div>
          <Link to='/' className="host">
          <FormattedMessage id="nav-text1" defaultMessage="Hostcommerce" />
        </Link>
          </div>
          <button onClick={props.closeSidebar}>
            <CgClose />
          </button>
        </div>

        <div className="sidebar-link">
          <div className="inner-sidebar-link">
            <Link to="/" className="link">
              <FormattedMessage id="nav-text2" />
            </Link>
          </div>
        </div>

        <div className="sidebar-link">
          <div className="inner-sidebar-link">
            <Link to="/" className="link">
            <FormattedMessage id="nav-text3" />
            </Link>
          </div>
        </div>

        <div className="sidebar-link">
          <div className="inner-sidebar-link">
            <Link to="/pricing" className="link">
            <FormattedMessage id="nav-text4"  />
            </Link>
          </div>
        </div>

        <div className="sidebar-link">
          <div className="inner-sidebar-link">
            <Link to="/" className="link">
            <FormattedMessage id="nav-text5"  />
            </Link>
          </div>
        </div>
        <div className="sidebar-link">
          <div className="inner-sidebar-link">
            <Link to="/" className="link">
            <FormattedMessage id="nav-text6"  />
            </Link>
          </div>
        </div>

        <div className="sidebar-link">
          <div className="inner-sidebar-link">
            <Link to="/" className="link">
            <FormattedMessage id="nav-text7"  />
            </Link>
          </div>
        </div>

        <div className="sidebar-link">
          <div className="inner-sidebar-link">
            <Link to="/contact" className="link">
            <FormattedMessage id="nav-text8" />
            </Link>
          </div>
        </div>
        
        <div className="nav-right-auth">
        <BiSearch />
        <Link to="/login" className="first-button">
          <FormattedMessage id="login"  />
        </Link>
        <Link to="/" className="btn">
          <FormattedMessage id="signup" />
        </Link>
        </div>
      </div>
      <div className="backdrop" onClick={props.closeSidebar}></div>
    </div>
  );
};

export default Mobilenav;
