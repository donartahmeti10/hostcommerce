import React, {useState} from "react";
import "./brand.scss";
import { FormattedMessage } from "react-intl";
import { IoMdPlay } from "react-icons/io";
import { IoMdArrowDropup, IoMdArrowDropdown } from "react-icons/io";
import { IoMdPeople } from "react-icons/io";
import { TiTick } from "react-icons/ti";
import { HiMiniArrowTrendingUp } from "react-icons/hi2";
import { IoChatbubbleEllipses } from "react-icons/io5";

const Brand = () => {

  return (
    <div className="brand-container">
      <div className="brand">
        <h1 data-aos="fade-down">
          <FormattedMessage id="brand1"/>
        </h1>
        <p>
          <FormattedMessage
            id="brand2"
          />
        </p>
        <div className="line-button">
          <button data-aos="fade-up-right" className="btn">
            <FormattedMessage id="start" />
          </button>
          <div data-aos="fade-up-left" className="play">
            <IoMdPlay />
          </div>
          <small data-aos="fade-up-left">
            <FormattedMessage id="brand3" />
          </small>
        </div>
      </div>
      <div className="background"></div>
      <div className="bg1"></div>
      <div className="ic-conta">
      <IoMdPeople />
      </div>
      <div className="ic-conta1">
      <TiTick />
      </div>
      <div className="ic-conta2">
      <HiMiniArrowTrendingUp />
      </div>
      <div className="ic-conta3">
      <IoChatbubbleEllipses />
      </div>
      <div data-aos="flip-right" className="box-brand1">
        <div className="text-box">
          <p>
            <FormattedMessage id="brand4" />
          </p>
          <h4>3,456</h4>
          <small>+ 2.4</small>
          <div className="line"></div>
        </div>
      </div>
      <div data-aos="flip-down" className="box-brand2">
        <div className="price1">
          <div className="top-price">
            <div className="img1"></div>
            <div className="grow">
              <IoMdArrowDropup />
              +1.4%
            </div>
          </div>
          <h4>$23,000</h4>
          <small>
            <FormattedMessage id="brand5" />
          </small>
        </div>
        <div className="price2">
          <div className="top-price">
            <div className="img2"></div>
            <div className="grow1">
              <IoMdArrowDropdown />
              -2.9%
            </div>
          </div>
          <h4>$32,000</h4>
          <small>
            <FormattedMessage id="brand6" />
          </small>
        </div>
      </div>
    </div>
  );
};

export default Brand;
