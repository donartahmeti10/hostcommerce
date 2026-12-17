import React from "react";
import "./loading.scss";

const Loading = () => {
  return (
    <div className="loading">
      <svg className="loader" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 340 340">
        <circle cx="170" cy="170" r="160" stroke="#4709A4" />
        <circle cx="170" cy="170" r="135" stroke="#C13DA1" />
        <circle cx="170" cy="170" r="110" stroke="#4709A4" />
        <circle cx="170" cy="170" r="85" stroke="#C13DA1" />
      </svg>
    </div>
  );
};

export default Loading;