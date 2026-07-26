// src/App.jsx
import WeatherForecast from "../component/WeatherForecast";
import weatherForecasts from "./weatherList";

const App = () => {
  return (
     <>
      <h1>Local Weather</h1>
      <section>
        {weatherForecasts.map((e, index) => {
          return (
            <WeatherForecast key={index} {...e} />
          )
        })}
      </section>
    </>
  );
}

export default App