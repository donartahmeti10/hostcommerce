import { useState, useEffect } from "react";
import axios from "axios";
import { useSelector } from "react-redux";

const useFetchMaximize = () => {
  const [maximize, setMaximizeData] = useState([]);
  const language = useSelector((state) => state.language.language);

  useEffect(() => {
    const getApiLinkForLanguage = (language) => {
      switch (language) {
        case "en-GB":
          return `/API/Maximize.json`;
        case "sq-AL":
          return `/API/Maximize-AL.json`;
        case "de-DE":
          return `/API/Maximize-DE.json`;
        default:
          return `/API/Maximize.json`;
      }
    };

    const GetCityData = async () => {
      const apiLink = getApiLinkForLanguage(language);
      try {
        const response = await axios.get(apiLink);
        setMaximizeData(response.data);
      } catch (error) {
        console.error("Error fetching city data:", error);
      }
    };

    GetCityData();
  }, [language]);

  return maximize;
};

export default useFetchMaximize;
