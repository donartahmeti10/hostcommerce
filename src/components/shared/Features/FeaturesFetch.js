import { useState, useEffect } from "react";
import axios from "axios";
import { useSelector } from "react-redux";

const useFetchFeatures = () => {
  const [features, setFeaturesData] = useState([]);
  const language = useSelector((state) => state.language.language);

  useEffect(() => {
    const getApiLinkForLanguage = (language) => {
      switch (language) {
        case "en-GB":
          return `/API/Features.json`;
        case "sq-AL":
          return `/API/Features-AL.json`;
        case "de-DE":
          return `/API/Features-DE.json`;
        default:
          return `/API/Features.json`;
      }
    };

    const GetCityData = async () => {
      const apiLink = getApiLinkForLanguage(language);
      try {
        const response = await axios.get(apiLink);
        setFeaturesData(response.data);
      } catch (error) {
        console.error("Error fetching city data:", error);
      }
    };

    GetCityData();
  }, [language]);

  return features;
};

export default useFetchFeatures;
