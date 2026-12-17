import React, { useState } from "react";
import "./login.scss";
import { FormattedMessage } from "react-intl";
import { MdLocalPhone, MdEmail, MdPerson } from "react-icons/md";
import { TfiEmail } from "react-icons/tfi";
import { FiMessageSquare } from "react-icons/fi";

const Login = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [text, setText] = useState("");

  return (
    <div className="login-page">
      <div className="shadow"></div>
      <div className="wrap">
        <div data-aos="fade-right" className="left-login">
          <h1>
            <FormattedMessage id="login1" />
          </h1>
          <p>
            <FormattedMessage id="login2" />
          </p>
          <div className="email">
            <MdEmail />
            <span>
              <FormattedMessage id="login3" />
            </span>
          </div>
          <div className="phone">
            <MdLocalPhone />
            +383 44 589 188
          </div>
        </div>
        <div className="right-login">
          <div data-aos="fade-left" className="box">
            <div className="email-container">
              <span>
                <MdPerson />
              </span>
              <FormattedMessage id="enter-your-name1">
                {(msg) => (
                  <input
                    type="name"
                    id="name"
                    name="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={msg}
                  />
                )}
              </FormattedMessage>
            </div>
            <div className="email-container">
              <span>
                <TfiEmail />
              </span>
              <FormattedMessage id="enter-your-emaill">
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
            </div>
            <div className="email-container1">
              <span>
              <FiMessageSquare />
              </span>
              <FormattedMessage id="message-text">
                {(msg) => (
                  <input
                    type="textarea"
                    id="textarea"
                    name="textarea"
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    placeholder={msg}
                  />
                )}
              </FormattedMessage>
            </div>
            <div className="check">
              <input type="checkbox" />
              <p>
                <FormattedMessage id="remeber1" />
              </p>
            </div>
            <button className="btn1">
              <FormattedMessage id="send" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
