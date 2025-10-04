import { useContext, useEffect, useState } from "react";
import FewClouds from "./assets/backgrounds/few-clouds.jpg";
import Mist from "./assets/backgrounds/mist.jpeg";
import RainyDay from "./assets/backgrounds/rainy-day.jpg";
import ScatteredClouds from "./assets/backgrounds/scattered-clouds.jpg";
import Snow from "./assets/backgrounds/snow.jpg";
import Sunny from "./assets/backgrounds/sunny.jpg";
import Thunderstorm from "./assets/backgrounds/thunderstorm.jpg";
import Header from "./components/header/Header";
import WeatherBoard from "./components/weatherBoard/WeatherBoard";
import { WeatherContext } from "./context";

const Page = () => {
  const { weatherData, loading } = useContext(WeatherContext);
  const [weatherImage, setWeatherImage] = useState("");

  const getWeatherImage = (climate) => {
    switch (climate) {
      case "Rain":
        return RainyDay;
      case "Clouds":
        return ScatteredClouds;
      case "Clear":
        return Sunny;
      case "Snow":
        return Snow;
      case "Thunder":
        return Thunderstorm;
      case "Haze":
        return FewClouds;
      case "Fog":
        return Mist;
      case "Mist":
        return Mist;
      default:
        return Sunny;
    }
  };

  useEffect(() => {
    const weatherBg = getWeatherImage(weatherData.climate);
    setWeatherImage(weatherBg);
  }, [weatherData.climate]);

  return (
    <>
      {loading.state ? (
        <div className="flex justify-center items-center h-screen">
          <p>{loading.message}</p>
        </div>
      ) : (
        <>
          <Header />
          <main>
            <section
              style={{ backgroundImage: `url(${weatherImage})` }}
              className="flex items-center justify-center h-screen"
            >
              <WeatherBoard />
            </section>
          </main>
        </>
      )}
    </>
  );
};

export default Page;
