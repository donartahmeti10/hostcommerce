import React from "react";
import "./contact.scss";
import { FormattedMessage } from "react-intl";
import { MdPointOfSale } from "react-icons/md";
import { RiArrowRightSLine } from "react-icons/ri";
import { TfiHeadphoneAlt } from "react-icons/tfi";
import { PiSpeakerHighFill } from "react-icons/pi";
import { Link } from "react-router-dom";

const Contact = () => {
  return (
    <div className="contact-container">
      <div className="shadow"></div>
      <div className="items">
        <h1 data-aos="fade-down">
          <FormattedMessage id="contact-text1" />
        </h1>
        <p>
          <FormattedMessage
            id="contact-text2"
          />
        </p>
        <div className="wrapper">
          <div data-aos="flip-up" className="box">
            <div className="icon-container">
              <MdPointOfSale />
            </div>
            <h4>
              <FormattedMessage id="sale" />
            </h4>
            <span>
              <FormattedMessage
                id="contact-text3"
              />
            </span>
            <small>
              <FormattedMessage
                id="contact-text4"
              />
              <RiArrowRightSLine />
            </small>
          </div>
         
          <div data-aos="flip-up" className="box">
          
            <div className="icon-container">
              <TfiHeadphoneAlt />
            </div>
            <h4>
              <FormattedMessage id="sale1" />
            </h4>
            <span>
              <FormattedMessage
                id="contact-text5"
              />
            </span>
            <Link to='/login'>
            <small>
              <FormattedMessage
                id="contact-text6"
              />
              <RiArrowRightSLine />
            </small>
            </Link>
          </div>
          <div data-aos="flip-up" className="box">
            <div className="icon-container">
              <PiSpeakerHighFill />
            </div>
            <h4>
              <FormattedMessage id="sale2" />
            </h4>
            <span>
              <FormattedMessage
                id="contact-text7"
              />
            </span>
            <small>
              <FormattedMessage
                id="contact-text8"
              />
              <RiArrowRightSLine />
            </small>
          </div>
        </div>
        <p>
          <FormattedMessage
            id="general1"
          />
        </p>
        <h5 data-aos="fade-up">
          <FormattedMessage
            id="general2"
          />
        </h5>
      </div>
    </div>
  );
};

export default Contact;
