import { useState, useEffect } from "react";
import axios from "axios";
import { useSelector } from "react-redux";

const useFetchFooter = () => {
  const [footer, setFooterData] = useState([]);
  const language = useSelector((state) => state.language.language);

  useEffect(() => {
    const getApiLinkForLanguage = (language) => {
      switch (language) {
        case "en-GB":
          return `/API/Footer.json`;
        case "sq-AL":
          return `/API/Footer-AL.json`;
        case "de-DE":
          return `/API/Footer-DE.json`;
        default:
          return `/API/Footer.json`;
      }
    };

    const GetCityData = async () => {
      const apiLink = getApiLinkForLanguage(language);
      try {
        const response = await axios.get(apiLink);
        setFooterData(response.data);
      } catch (error) {
        console.error("Error fetching city data:", error);
      }
    };

    GetCityData();
  }, [language]);

  return footer;
};

export default useFetchFooter;
