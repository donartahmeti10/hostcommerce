import React from "react";
import "./fast.scss";
import { FormattedMessage } from "react-intl";
import { MdOutlineRocket } from "react-icons/md";
import { GiCardExchange } from "react-icons/gi";
import { RiComputerLine } from "react-icons/ri";

const Fast = () => {
  return (
    <div className="fast-container">
      <div className="shadow"></div>
      <div className="wrapper">
        <h1 data-aos="fade-down">
          <FormattedMessage
            id="fast-text1"
          />
        </h1>
        <p>
          <FormattedMessage
            id="fast-text2"
          />
        </p>
        <div className="quick">
          <div  data-aos="flip-up" className="setup">
            <div className="icon-container">
              <MdOutlineRocket />
            </div>
            <span>
              <FormattedMessage
                id="fast-text3"
              />
            </span>
          </div>

          <div  data-aos="flip-up" className="setup">
            <div className="icon-container">
              <GiCardExchange />
            </div>
            <span>
              <FormattedMessage
                id="fast-text4"
              />
            </span>
          </div>

          <div  data-aos="flip-up" className="setup">
            <div className="icon-container">
              <RiComputerLine />
            </div>
            <span>
              <FormattedMessage
                id="fast-text5"
              />
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Fast;
