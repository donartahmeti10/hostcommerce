import React, { useState } from "react";
import "./currency.scss";
import { BsCurrencyDollar } from "react-icons/bs";
import { MdKeyboardArrowDown } from "react-icons/md";
import { CurrencyData } from "./Currency1";

const Currency = () => {
  const [showBox, setShowBox] = useState(false);
  const [selectedCurrency, setSelectedCurrency] = useState({
    title: "USD",
    color: "#31a54c",
    icon: <BsCurrencyDollar />,
  });

  const toggleBox = () => {
    setShowBox(!showBox);
  };

  const handleCurrencySelect = (currency) => {
    const selected = CurrencyData.find((item) => item.title === currency);
    setSelectedCurrency(selected);
    setShowBox(false);
  };

  return (
    <div className="currency">
      <div className="line1" onClick={toggleBox}>
        <div className="selected-currency" style={{ background: selectedCurrency.color }}>
          {selectedCurrency.icon}
        </div>
        <div className="currency-title">{selectedCurrency.title}</div>
        <div className="arrow">
          <MdKeyboardArrowDown />
        </div>
      </div>
      {showBox && (
        <div className="box">
          <div className="flex">
            {CurrencyData.map((props) => (
              <div className="items" key={props.id} onClick={() => handleCurrencySelect(props.title)}>
                <div className="icon-container" style={{ background: props.color }}>
                  {props.icon}
                </div>
                <div className="currency-title">{props.title}</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Currency;
