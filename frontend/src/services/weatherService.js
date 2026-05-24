import axios from "axios";

const API_KEY = "5234d3c2afc81d07a7c67dc9b2b9ed97";

export const getWeather = async (city = "Bhopal") => {
  try {
    const response = await axios.get(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
    );

    return response.data;
  } catch (error) {
    console.log(error);

    return null;
  }
};