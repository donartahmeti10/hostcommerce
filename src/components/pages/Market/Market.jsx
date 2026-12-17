import React from "react";
import "./market.scss";
import { FormattedMessage } from "react-intl";
import { HiMiniArrowRight } from "react-icons/hi2";

const Market = () => {
  return (
    <div className="market-container">
      <div className="left-market">
        <div data-aos="fade-right" className="image"></div>
      </div>
      <div className="right-market">
        <h1 data-aos="fade-left">
          <FormattedMessage
            id="market-text1"
          />{" "}
        </h1>
        <p>
          <FormattedMessage
            id="market-text2"
          />
        </p>
        <button className="btn1">
          <FormattedMessage id="learn" />
          <HiMiniArrowRight />{" "}
        </button>
      </div>
    </div>
  );
};

export default Market;
