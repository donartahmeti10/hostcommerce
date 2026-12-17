import React from "react";
import "./reduce.scss";
import { FormattedMessage } from "react-intl";
import { HiMiniArrowRight } from "react-icons/hi2";

const Reduce = () => {
  return (
    <div className="reduce-container">
      <div data-aos="fade-right" className="left-reduce">
        <div className="reduceimg"></div>
      </div>
      <div data-aos="fade-left" className="right-reduce">
        <h1>
          <FormattedMessage
            id="reduce-text1"
          />
        </h1>
        <p>
          <FormattedMessage
            id="reduce-text2"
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

export default Reduce;
