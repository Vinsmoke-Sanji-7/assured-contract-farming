import { useEffect, useState } from "react";

import {
  FaTemperatureHigh,
  FaTint,
  FaWind,
  FaCloudSun,
  FaMapMarkerAlt,
} from "react-icons/fa";

import { getWeather } from "../services/weatherService";

const WeatherCard = () => {
  const [weather, setWeather] = useState(null);

  const fetchWeather = async () => {
    const data = await getWeather("Bhopal");

    setWeather(data);
  };

  useEffect(() => {
    fetchWeather();
  }, []);

  if (!weather) {
    return (
      <div className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white p-8 rounded-2xl shadow-xl animate-pulse">
        <h2 className="text-2xl font-bold">
          Loading Weather...
        </h2>
      </div>
    );
  }

  return (
    <div className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white p-8 rounded-2xl shadow-xl mb-10">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-3xl font-bold">
            Weather Forecast
          </h2>

          <p className="text-blue-100 mt-2">
            Real-time farming weather insights
          </p>
        </div>

        <div className="text-6xl opacity-80">
          <FaCloudSun />
        </div>
      </div>

      {/* Weather Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
        <div className="bg-white/20 backdrop-blur-lg rounded-2xl p-5">
          <div className="text-3xl mb-3">
            <FaMapMarkerAlt />
          </div>

          <h3 className="text-lg font-semibold">
            City
          </h3>

          <p className="text-2xl font-bold mt-2">
            {weather.name}
          </p>
        </div>

        <div className="bg-white/20 backdrop-blur-lg rounded-2xl p-5">
          <div className="text-3xl mb-3">
            <FaTemperatureHigh />
          </div>

          <h3 className="text-lg font-semibold">
            Temperature
          </h3>

          <p className="text-2xl font-bold mt-2">
            {weather.main.temp}°C
          </p>
        </div>

        <div className="bg-white/20 backdrop-blur-lg rounded-2xl p-5">
          <div className="text-3xl mb-3">
            <FaCloudSun />
          </div>

          <h3 className="text-lg font-semibold">
            Condition
          </h3>

          <p className="text-2xl font-bold mt-2">
            {weather.weather[0].main}
          </p>
        </div>

        <div className="bg-white/20 backdrop-blur-lg rounded-2xl p-5">
          <div className="text-3xl mb-3">
            <FaTint />
          </div>

          <h3 className="text-lg font-semibold">
            Humidity
          </h3>

          <p className="text-2xl font-bold mt-2">
            {weather.main.humidity}%
          </p>
        </div>

        <div className="bg-white/20 backdrop-blur-lg rounded-2xl p-5">
          <div className="text-3xl mb-3">
            <FaWind />
          </div>

          <h3 className="text-lg font-semibold">
            Wind Speed
          </h3>

          <p className="text-2xl font-bold mt-2">
            {weather.wind.speed} m/s
          </p>
        </div>
      </div>
    </div>
  );
};

export default WeatherCard;