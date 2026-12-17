import { useState, useEffect } from "react";
import axios from "axios";
import { useSelector } from "react-redux";

const useFetchFooter4 = () => {
  const [footer4, setFooter4Data] = useState([]);
  const language = useSelector((state) => state.language.language);

  useEffect(() => {
    const getApiLinkForLanguage = (language) => {
      switch (language) {
        case "en-GB":
          return `/API/Footer4.json`;
        case "sq-AL":
          return `/API/Footer4-AL.json`;
        case "de-DE":
          return `/API/Footer4-DE.json`;
        default:
          return `/API/Footer4.json`;
      }
    };

    const GetCityData = async () => {
      const apiLink = getApiLinkForLanguage(language);
      try {
        const response = await axios.get(apiLink);
        setFooter4Data(response.data);
      } catch (error) {
        console.error("Error fetching city data:", error);
      }
    };

    GetCityData();
  }, [language]);

  return footer4;
};

export default useFetchFooter4;
