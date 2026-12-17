import React, { useState } from "react";
import "./maximize.scss";
import { FormattedMessage } from "react-intl";
import Carousel from "react-elastic-carousel";
import useFetchMaximize from "./Maximizefetch";

const Maximize = () => {
  const maximizeData = useFetchMaximize();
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
    <div className="maximize">
      <div className="text-maximize">
        <h1>
          <FormattedMessage
            id="maximize-text1"
          />
        </h1>
      </div>
      <div className="middle-maximize">
        <Carousel
          ref={carouselRef}
          onPrevStart={onPrevStart}
          onNextStart={onNextStart}
          disableArrowsOnEnd={false}
        >
          {maximizeData.map((group, index) => (
            <div key={index} className={group.cls}>
              <div  className="card-menu">
                {group.items.map((item, idx) => (
                  <div
                    key={idx}
                    data-aos="flip-left"
                    className="menu-item">
                    <div className="boxes" style={{ background: item.color, borderStyle:"dotted", borderColor:item.border}} />
                    <div className="bottom-chosen">
                        <div className="background">
                        <img src={item.img} alt={item.title} className="image2" />
                        </div>
                        <div className="shadow"></div>
                        <div className="icon-container" style={{ background: item.color}}>
                          <div className="bg-container">
                        <img src={item.icon} className="icon1" alt={item.title} />
                        <div className="circle" style={{background:item.circle}}></div>
                        <div className="circle1" style={{background:item.circle1}}></div>
                        <div className="circle2" style={{background:item.circle2}}></div>
                        <div className="circle3" style={{background:item.circle3}}></div>
                        </div>
                        </div>
                      <h2>{item.title}</h2>
                      <p>{item.content}</p>
                    </div>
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

export default Maximize;
