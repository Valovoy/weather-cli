import chalk from "chalk";
import dedent from "dedent";

const printError = (error) => {
  console.error(`${chalk.bgRed(" ERROR ")} ${error}`);
};

const printSuccess = (message) => {
  console.log(`${chalk.bgGreen(" SUCCESS ")} ${message}`);
};

const printHelp = () => {
  console.log(
    dedent(`${chalk.bgCyan(" HELP ")}
    Без параметров - вывод погоды
    -s [CITY] - установка города
    -h - вывод помощи
    -t [API_KEY] - установка ключа`),
  );
};

const printWeather = (response, icon) => {
  console.info(
    dedent(`${chalk.bgCyan(`Weather in ${response.name}`)}
    ${icon} ${response.weather[0].description} 
    🌡️ Temp °C - ${response.main.temp} (feels like ${response.main.feels_like})
    Humidity - ${response.main.humidity}%
    Wind - ${response.wind.speed} m/s`),
  );
};

export { printError, printSuccess, printHelp, printWeather };
