import { useState, useEffect } from "react";
import axios from "axios";
import { useSelector } from "react-redux";

const useFetchFooter1 = () => {
  const [footer1, setFooter1Data] = useState([]);
  const language = useSelector((state) => state.language.language);

  useEffect(() => {
    const getApiLinkForLanguage = (language) => {
      switch (language) {
        case "en-GB":
          return `/API/Footer1.json`;
        case "sq-AL":
          return `/API/Footer1-AL.json`;
        case "de-DE":
          return `/API/Footer1-DE.json`;
        default:
          return `/API/Footer1.json`;
      }
    };

    const GetCityData = async () => {
      const apiLink = getApiLinkForLanguage(language);
      try {
        const response = await axios.get(apiLink);
        setFooter1Data(response.data);
      } catch (error) {
        console.error("Error fetching city data:", error);
      }
    };

    GetCityData();
  }, [language]);

  return footer1;
};

export default useFetchFooter1;
