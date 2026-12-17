import React, { useState } from "react";
import "./subscribe.scss";
import { FormattedMessage } from "react-intl";
import { MdEmail } from "react-icons/md";
import { HiMiniArrowRight } from "react-icons/hi2";

const Subscribe = () => {
  const [email, setEmail] = useState("");

  return (
    <div className="subscribe-container">
      <div className="sub">
        <div className="image1"></div>
        <div className="image2"></div>
        <h1 data-aos="fade-down">
          <FormattedMessage
            id="subscribe-text1"
            defaultMessage="Subscribe to our Newsletter"
          />
        </h1>
        <div data-aos="fade-up" className="email-container">
          <span>
            <MdEmail />
          </span>
          <FormattedMessage id="enter-your-email">
            {(msg) => (
              <input
                type="email"
                id="email"
                name="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={msg}
              />
            )}
          </FormattedMessage>
          <button className="btn1">
            <FormattedMessage id="subscribe" />
          </button>
        </div>
      </div>
      <div className="fire">
        <div className="circle1"></div>
        <div className="left-fire">
          <div className="img-rocket"></div>
        </div>
        <div className="right-fire">
          <div className="text-fire">
            <h1>
              <FormattedMessage id="fire1" />
            </h1>
            <h1 className="cl">
              <FormattedMessage id="fire2" />
            </h1>
            <div className="up">!</div>
          </div>
          <p>
            <FormattedMessage
              id="fire3"
            />
          </p>
          <button className="btn1">
            <FormattedMessage id="discuss" />
            <HiMiniArrowRight />{" "}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Subscribe;
