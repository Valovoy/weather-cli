#!/usr/bin/env node
import { getArgs } from "./helpers/args.js";
import {
  printHelp,
  printError,
  printSuccess,
  printWeather,
} from "./services/log.service.js";
import {
  getKeyValue,
  saveKeyValue,
  TOKEN_DICTIONARY,
} from "./services/storage.service.js";
import { getWeather, getIcon } from "./services/api.service.js";

const saveToken = async (token) => {
  if (!token.length) {
    printError("Token is not defined");
    return;
  }

  try {
    await saveKeyValue(TOKEN_DICTIONARY.token, token);
    printSuccess("Token saved");
  } catch (error) {
    printError(error.message);
  }
};

const saveCity = async (city) => {
  if (!city.length) {
    printError("City is not defined");
    return;
  }

  try {
    await saveKeyValue(TOKEN_DICTIONARY.city, city);
    printSuccess("City saved");
  } catch (error) {
    printError(error.message);
  }
};

const getForecast = async () => {
  try {
    const city = await getKeyValue(TOKEN_DICTIONARY.city);

    const data = await getWeather(city);
    const icon = getIcon(data.weather[0].icon);

    printWeather(data, icon);
  } catch (error) {
    if (error?.response?.status === 404) {
      printError("The city is incorrect");
    } else if (error?.response?.status === 401) {
      printError("The token is incorrect");
    } else {
      printError(error.message);
    }
  }
};

const initCLI = () => {
  const args = getArgs(process.argv); // process.argv - это массив, содержащий все аргументы, переданные скрипту при запуске

  if (args.h) {
    printHelp();
  }
  if (args.s) {
    // Save city
    saveCity(args.s);
  }

  if (args.t) {
    //Save token
    saveToken(args.t);
  }

  getForecast();

  //Show weather
};

initCLI();
