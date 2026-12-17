import React from "react";
import "./footer.scss";
import { FormattedMessage } from "react-intl";
import { FaFacebookF, FaLinkedinIn, FaPlay } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import useFetchFooter from "../FooterFetch/FooterFetch";
import useFetchFooter1 from "../FooterFetch/FooterFetch1";
import useFetchFooter2 from "../FooterFetch/FooterFetch2";
import useFetchFooter3 from "../FooterFetch/FooterFetch3";
import useFetchFooter4 from "../FooterFetch/FooterFetch4";
import SelectLanguange from "../SelectLanguage/SelectLanguage";
import ColorSwitch from "./ColorSwitch";
import { BsSun, BsMoon } from "react-icons/bs";
import ModeSwitch from "./ModeSwitch";
import { Link } from "react-router-dom";
import Currency from "./Currency";

const Footer = (props) => {
  const footerData = useFetchFooter();
  const footerData1 = useFetchFooter1();
  const footerData2 = useFetchFooter2();
  const footerData3 = useFetchFooter3();
  const footerData4 = useFetchFooter4();

  return (
    <footer>
      <div className="top-footer">
        <div className="left-top-footer">
          <div className="icon-container">
            <div className="icon"></div>
            <h1>
              <FormattedMessage
                id="top-footer1"
                defaultMessage="Hostcommerce"
              />
            </h1>
          </div>
          <p>
            <FormattedMessage
              id="top-footer2"
            />
          </p>
        </div>
        <div className="middle-top-footer">
          <p>
            <FormattedMessage id="top-footer3" />
          </p>
          <div className="get1">
            <div className="icon1"></div>
            <div className="text-get">
              <span>
                <FormattedMessage id="top-footer4" />
              </span>
              <small>
                <FormattedMessage
                  id="top-footer5" defaultMessage="Google Play"
                />
              </small>
            </div>
          </div>
          <div className="get1">
            <div className="icon2"></div>
            <div className="text-get">
              <h6>
                <FormattedMessage
                  id="top-footer6"
                />
              </h6>
              <small>
                <FormattedMessage id="top-footer7" defaultMessage="App Store" />
              </small>
            </div>
          </div>
        </div>
        <div className="right-top-footer">
          <p>
            <FormattedMessage id="top-footer8"/>
          </p>
          <div className="app">
            <FaFacebookF />
            <FaXTwitter />
            <FaLinkedinIn />
            <FaPlay />
          </div>
        </div>
      </div>
      <div className="line">
        <div className="middle-footer">
          {footerData.map((group, index) => (
            <div key={index} className={group.cls}>
              <div className="top-ft">
                <span>{group.about}</span>
              </div>{" "}
              <div className="card-menu">
                {group.items.map((item, idx) => (
                  <div key={idx} className="menu-item">
                    <div className="middle-text">
                      <Link className="to" to={item.to}>
                      <p>{item.title}</p>
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className="middle-footer">
          {footerData1.map((group, index) => (
            <div key={index} className={group.cls}>
              <div className="top-ft">
                <span>{group.about}</span>
              </div>{" "}
              <div className="card-menu">
                {group.items.map((item, idx) => (
                  <div key={idx} className="menu-item">
                    <div className="middle-text">
                      <p>{item.title}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className="middle-footer">
          {footerData2.map((group, index) => (
            <div key={index} className={group.cls}>
              <div className="top-ft">
                <span>{group.about}</span>
              </div>{" "}
              <div className="card-menu">
                {group.items.map((item, idx) => (
                  <div key={idx} className="menu-item">
                    <div className="middle-text">
                      <p>{item.title}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className="middle-footer">
          {footerData3.map((group, index) => (
            <div key={index} className={group.cls}>
              <div className="top-ft">
                <span>{group.about}</span>
              </div>{" "}
              <div className="card-menu">
                {group.items.map((item, idx) => (
                  <div key={idx} className="menu-item">
                    <div className="middle-text">
                      <p>{item.title}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className="middle-footer">
          {footerData4.map((group, index) => (
            <div key={index} className={group.cls}>
              <div className="top-ft">
                <span>{group.about}</span>
              </div>
              <div className="card-menu">
                {group.items.map((item, idx) => (
                  <div key={idx} className="menu-item">
                    <div className="middle-text">
                      <p>{item.title}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bottom-footer">
        <div className="left-bottom-footer">
          <h3>
            <FormattedMessage
              id="bottom-footer1"
            />
          </h3>
        </div>
        <div className="middle-bottom-footer">
          <div className="sun-moon">
            <BsSun />
            <ModeSwitch />
            <BsMoon />
          </div>
        </div>
        <div className="right-bottom-footer">
          <div className="prefered-theme">
            <h5>
              <FormattedMessage id="color" />
            </h5>
            <ColorSwitch />
          </div>
          <div className="md">
          <Currency />
          </div>
          <SelectLanguange
            setLanguage={props.setLanguage}
            language={props.language}
          />
        </div>
      </div>
    </footer>
  );
};

export default Footer;
