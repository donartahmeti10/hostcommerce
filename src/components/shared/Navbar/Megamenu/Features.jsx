import React from "react";
import useFetchFeatures from "../../Features/FeaturesFetch";
import "./megamenu.scss";
import { FormattedMessage } from "react-intl";
import { IoIosArrowForward } from "react-icons/io";

const Features = () => {
  const featuresData = useFetchFeatures();

  return (
    <div className="nav-megamenu features-megamenu">
      <div className="menu-links">
        <h5>
          <FormattedMessage id="nav-text2" />
        </h5>
        <div className="wrapper">
          {featuresData.map((props) => (
            <div className="menu-item">
              <div className="image-container">
                <img src={props.img} alt={props.title} className="image1" />
              </div>
              <div className="detail">
                <h4>{props.title}</h4>
                <p>{props.content}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="bottom">
                <p><FormattedMessage id="all" defaultMessage='View All Features' /></p>
                <IoIosArrowForward />
              </div>
      </div>
    </div>
  );
};

export default Features;
