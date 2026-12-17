import React from "react";
import "./rocket.scss";
import { FormattedMessage } from "react-intl";
import { HiMiniArrowRight } from "react-icons/hi2";

const Rocket = () => {
  return (
    <div className="rocket-container">
      <div className="left-rocket">
        <h1 data-aos="fade-right">
          <FormattedMessage
            id="rocket-text1"
          />
        </h1>
        <p data-aos="fade-left">
          <FormattedMessage
            id="rocket-text2"
          />
        </p>
        <button data-aos="fade-right" className="btn1">
          <FormattedMessage id="learn"/>
          <HiMiniArrowRight />{" "}
        </button>
      </div>
      <div className="right-rocket">
        <div className="dotted"></div>
        <div className="icon11"></div>
        <div className="icon2"></div>
        <div className="image1"></div>
      </div>
    </div>
  );
};

export default Rocket;
