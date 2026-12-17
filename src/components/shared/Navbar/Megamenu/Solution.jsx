import React from "react";
import "./megamenu.scss";
import { FormattedMessage } from "react-intl";
import { IoIosArrowForward } from "react-icons/io";

const Solution = () => {
  return (
    <div className="nav-megamenu solution-megamenu">
      <div className="wrapper">
        <div className="left-side">
          <div className="b2b">
            <div className="enterprise">
              <div className="img-conta">
                <div className="img1"></div>
              </div>
              <h3>
                <FormattedMessage id="title1" />{" "}
              </h3>
              <ul>
                <li className="enter">
                  <FormattedMessage id="enter1" />
                </li>
                <li className="enter">
                  <FormattedMessage id="enter2" />
                </li>
                <li className="enter">
                  <FormattedMessage id="enter3" />
                </li>
                <li className="enter">
                  <FormattedMessage id="enter4" />
                </li>
                <li className="enter">
                  <FormattedMessage id="enter5" />
                </li>
              </ul>
            </div>
            <div className="enterprise">
              <div className="img-conta1">
                <div className="img2"></div>
              </div>
              <h3>
                <FormattedMessage id="title2" />{" "}
              </h3>
              <ul>
                <li className="enter1">
                  <FormattedMessage id="b1" />
                </li>
                <li className="enter1">
                  <FormattedMessage id="b2" />
                </li>
                <li className="enter1">
                  <FormattedMessage id="b3" />
                </li>
                <li className="enter1">
                  <FormattedMessage id="b4" />
                </li>
                <li className="enter1">
                  <FormattedMessage id="b5" />
                </li>
              </ul>
            </div>
            <div className="enterprise">
              <div className="img-conta3">
                <div className="img3"></div>
              </div>
              <h3>
                <FormattedMessage id="title3" />{" "}
              </h3>
              <ul>
                <li className="enter2">
                  <FormattedMessage id="c1" />
                </li>
                <li className="enter2">
                  <FormattedMessage id="c2" />{" "}
                </li>
                <li className="enter2">
                  <FormattedMessage id="c3" />{" "}
                </li>
                <li className="enter2">
                  <FormattedMessage id="c4" />{" "}
                </li>
              </ul>
            </div>
          </div>
          <div className="bottom">
            <p>
              <FormattedMessage id="all" defaultMessage="View All Features" />
            </p>
            <IoIosArrowForward />
          </div>
        </div>
        <div className="right-side">
          <div className="img-container"></div>
          <div className="shadow"></div>
          <div className="text">
            <h2>
              <FormattedMessage id="right1" />
            </h2>
            <p>
              <FormattedMessage id="right2" />
            </p>
            <button className="btn">
              <FormattedMessage id="contact" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Solution;
