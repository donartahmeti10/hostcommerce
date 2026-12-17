import React, { useState } from "react";
import "./client.scss";
import useFetchClient from "./ClientFetch";
import { FormattedMessage } from "react-intl";
import Carousel from "react-elastic-carousel";
import Tilt from "react-parallax-tilt";

const Client = () => {
  const ClientData = useFetchClient();
  const [isExtraOpen, setIsExtraOpen] = useState(false);
  const [selectedExtraData, setSelectedExtraData] = useState(null);

  const carouselRef = React.useRef(null);
  const onNextStart = (currentItem, nextItem) => {
    if (currentItem.index === nextItem.index) {
      carouselRef.current.goTo(0);
    }
  };
  const onPrevStart = (currentItem, nextItem) => {
    if (currentItem.index === nextItem.index) {
      carouselRef.current.goTo("single-slide".length);
    }
  };

  const handleAddExtra = (data) => {
    setSelectedExtraData(data);
    setIsExtraOpen(true);
  };

  return (
    <div className="client-container">
      <div className="text-client">
        <h1>
          <FormattedMessage id="client-text1" />
        </h1>
        <span>
          <FormattedMessage id="client-text2" />
        </span>
      </div>
      <div className="middle-client">
        <Carousel
          ref={carouselRef}
          onPrevStart={onPrevStart}
          onNextStart={onNextStart}
          disableArrowsOnEnd={false}
        >
          {ClientData.map((group, index) => (
            <div key={index} className={group.cls}>
              <div className="card-menu">
                {group.items.map((item, idx) => (
                  <div data-aos="flip-left" key={idx} className="menu-item">
                    {/* <Tilt> */}
                    <div className="bottom-client">
                      <div className="line">
                        <img
                          src={item.icon}
                          className="icon1"
                          alt={item.title}
                        />
                        <img
                          src={item.stars}
                          className="stars1"
                          alt={item.title}
                        />
                        <p>{item.rating}</p>
                      </div>
                      <div className="owner">
                      <span>{item.title}</span>
                      <div className="mana">
                      <img
                          src={item.icon}
                          className="iconn1"
                          alt={item.title}
                        />
                        <div className="textt">
                      <small>{item.name}</small>
                      <h6>{item.position}</h6>
                      </div>
                      </div>
                      </div>
                    </div>
                    {/* </Tilt> */}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </Carousel>
      </div>
    </div>
  );
};

export default Client;
