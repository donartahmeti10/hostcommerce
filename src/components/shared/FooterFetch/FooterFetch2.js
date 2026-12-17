import { useState, useEffect } from "react";
import axios from "axios";
import { useSelector } from "react-redux";

const useFetchFooter2 = () => {
  const [footer2, setFooter2Data] = useState([]);
  const language = useSelector((state) => state.language.language);

  useEffect(() => {
    const getApiLinkForLanguage = (language) => {
      switch (language) {
        case "en-GB":
          return `/API/Footer2.json`;
        case "sq-AL":
          return `/API/Footer2-AL.json`;
        case "de-DE":
          return `/API/Footer2-DE.json`;
        default:
          return `/API/Footer2.json`;
      }
    };

    const GetCityData = async () => {
      const apiLink = getApiLinkForLanguage(language);
      try {
        const response = await axios.get(apiLink);
        setFooter2Data(response.data);
      } catch (error) {
        console.error("Error fetching city data:", error);
      }
    };

    GetCityData();
  }, [language]);

  return footer2;
};

export default useFetchFooter2;
