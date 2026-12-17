import React from "react";
import "./megamenu.scss";
import { FormattedMessage } from "react-intl";
import { Link } from "react-router-dom";
import { FaVideo } from "react-icons/fa6";
import { FaHeadphones, FaLightbulb } from "react-icons/fa";
import { IoIosHelpCircle } from "react-icons/io";

const Resources = () => {
  return (
    <div className="nav-megamenu resources-megamenu">
      <div className="wrap">
        <div className="item">
          <div className="img-container1">
          <FaVideo />
          </div>
          <p>
            <FormattedMessage id="guide1" />
          </p>
        </div>
        <Link to='/login'>
          <div className="item">
            <div className="img-container2">
            <FaHeadphones />
            </div>
            <p>
              <FormattedMessage id="guide2" />
            </p>
          </div>
        </Link>
        <div className="item">
          <div className="img-container3">
          <FaLightbulb />
          </div>
          <p>
            <FormattedMessage id="guide3" />
          </p>
        </div>
        <div className="item">
          <div className="img-container4">
          <IoIosHelpCircle />
          </div>
          <p>
            <FormattedMessage id="guide4" />
          </p>
        </div>
      </div>
    </div>
  );
};

export default Resources;
