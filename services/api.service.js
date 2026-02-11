import axios from "axios";
import { getKeyValue, TOKEN_DICTIONARY } from "./storage.service.js";

const getIcon = (icon) => {
  switch (icon) {
    case "01d":
      return "☀️";
    case "01n":
      return "🌙";
    case "02d":
      return "⛅";
    case "02n":
      return "⛅";
    case "03d":
      return "☁️";
    case "03n":
      return "☁️";
    case "04d":
      return "☁️";
    case "04n":
      return "☁️";
    case "09d":
      return "🌧️";
    case "09n":
      return "🌧️";
    case "10d":
      return "🌦";
    case "10n":
      return "🌦";
    case "11d":
      return "🌩️";
    case "11n":
      return "🌩️";
    case "13d":
      return "❄️";
    case "13n":
      return "❄️";
    case "50d":
      return "🌫";
    case "50n":
      return "🌫";
  }
};

const getWeather = async (city) => {
  const token = await getKeyValue(TOKEN_DICTIONARY.token);

  if (!token) {
    throw new Error("Token is not defined, use command -t [API_KEY]");
  }

  const { data } = await axios.get(
    "https://api.openweathermap.org/data/2.5/weather",
    {
      params: {
        q: city,
        appid: token,
        units: "metric",
      },
    },
  );

  return data;
};

export { getWeather, getIcon };
