import { useState, useEffect } from "react";
import axios from "axios";
import { useSelector } from "react-redux";

const useFetchFooter3 = () => {
  const [footer3, setFooter3Data] = useState([]);
  const language = useSelector((state) => state.language.language);

  useEffect(() => {
    const getApiLinkForLanguage = (language) => {
      switch (language) {
        case "en-GB":
          return `/API/Footer3.json`;
        case "sq-AL":
          return `/API/Footer3-AL.json`;
        case "de-DE":
          return `/API/Footer3-DE.json`;
        default:
          return `/API/Footer3.json`;
      }
    };

    const GetCityData = async () => {
      const apiLink = getApiLinkForLanguage(language);
      try {
        const response = await axios.get(apiLink);
        setFooter3Data(response.data);
      } catch (error) {
        console.error("Error fetching city data:", error);
      }
    };

    GetCityData();
  }, [language]);

  return footer3;
};

export default useFetchFooter3;
