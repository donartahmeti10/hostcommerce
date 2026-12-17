import React from "react";
import "./powerful.scss";
import { FormattedMessage } from "react-intl";

const Powerful = () => {
  return (
    <div className="powerful-container">
      <div className="left-powerful">
        <h1 data-aos="fade-right">
          <FormattedMessage
            id="powerful-text1"
          />{" "}
        </h1>
        <p>
          <FormattedMessage
            id="powerful-text2"
          />
        </p>
        <div className="buttons">
          <button data-aos="fade-up-right" className="btn1">
            <FormattedMessage
              id="start1"
            />{" "}
          </button>
          <button data-aos="fade-up-left" className="btn">
            <FormattedMessage id="book" />
          </button>
        </div>
      </div>
      <div className="right-powerful">
        <div className="image"></div>
        <div data-aos="fade-left" className="box1">
        <div className="icon-container1">
            <div className="icon">
              <div className="ic"></div>
              <div className="circle-power"></div>
            </div>
          </div>
          <p>
            <FormattedMessage
              id="powerful-text3"
            />
          </p>
        </div>

        <div data-aos="fade-left" className="box2">
          <div className="icon-container2">
            <div className="icon1">
              <div className="ic1"></div>
              <div className="circle-power1"></div>
            </div>
          </div>
          <p>
            <FormattedMessage
              id="powerful-text4"
            />
          </p>
        </div>

        <div data-aos="fade-left" className="box3">
        <div className="icon-container3">
            <div className="icon2">
              <div className="ic2"></div>
              <div className="circle-power2"></div>
            </div>
          </div>
          <p>
            <FormattedMessage
              id="powerful-text5"
            />
          </p>
        </div>
      </div>
    </div>
  );
};

export default Powerful;
