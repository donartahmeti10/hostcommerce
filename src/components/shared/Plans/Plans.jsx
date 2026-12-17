import React from "react";
import "./plans.scss";
import { FormattedMessage } from "react-intl";
import { Plansdata1 } from "./Plans1";

const Plans = () => {
  return (
    <div className="plans-container">
      <h1 data-aos="fade-down">
        <FormattedMessage id="plans-text1" />
      </h1>
      <div className="line1">
        <p>
          <FormattedMessage id="plans-text2" />
        </p>
        <div className="circle">
          <div className="crc"></div>
        </div>
        <p>
          <FormattedMessage id="plans-text3" />
        </p>
      </div>
      <div className="most">
          <h5><FormattedMessage id="most" defaultMessage='Most Popular' /></h5>
        </div>
      <div className="wrapper">
        {Plansdata1.map((props) => {
          return (
            <div data-aos="flip-left" key={props.id} className="box">
              <div className="icon">{props.top}</div>
              <h2>{props.title}</h2>
              <h3>{props.title1}</h3>
              <div className="brand">
                <div className="storage">
                  <div className="left-storage">
                    <div className="img"> {props.topimage1}</div>
                    <p>{props.toptitle1}</p>
                  </div>
                  <div className="right-storage">
                    <small>{props.gb1}</small>
                  </div>
                </div>
                <div className="storage">
                  <div className="left-storage">
                    <div className="img"> {props.topimage}</div>
                    <p>{props.toptitle2}</p>
                  </div>
                  <div className="right-storage">
                    <small>{props.gb}</small>
                  </div>
                </div>
              </div>
              <div className="middle-plans">
                <h6>{props.plan}</h6>
                <div className="line">
                  {props.icon}
                  <span>{props.content}</span>
                </div>
                <div className="line">
                  {props.icon1}
                  <span>{props.content1}</span>
                </div>
                <div className="line">
                  {props.icon2}
                  <span>{props.content2}</span>
                </div>
                <div className="line">
                  {props.icon3}
                  <span>{props.content3}</span>
                </div>
                <div className="line">
                  {props.icon4}
                  <span>{props.content4}</span>
                </div>
                <div className="line">
                  {props.icon5}
                  <span>{props.content5}</span>
                </div>
                <div className="line">
                  {props.icon6}
                  <span>{props.content6}</span>
                </div>
                <div className="line">
                  {props.icon7}
                  <span>{props.content7}</span>
                </div>
                <div className="line">
                  {props.icon8}
                  <span>{props.content8}</span>
                </div>
              </div>
              <button className="btn1">
                <FormattedMessage id="started" />
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Plans;
