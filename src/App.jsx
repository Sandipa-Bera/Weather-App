import { useState } from 'react'
import './App.css'
import './index.css'
import { useEffect } from 'react'


function App() {
   const [weatherData, setWeatherData] = useState(null);//state to hold the weather data fetched from the API

   const [city, setCity] = useState("London");//state to hold the city name input by the user

   const [forecast, setForecast] = useState([]);//state to hold the weather forecast data for the next 5 days

    const [searchInput, setSearchInput] = useState("");//state to hold the value of the search input field

    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(false);

   const API_KEY = "4643f61a2d368b1f317f9a59a7da05c0";


   //Inside the useEffect, create an asynchronous function that will fetch the weather for a specific city from the Open weather API. Since it's an asynchronous operation, our function should also be asynchronous.
  
    const fetchWeatherData = async (cityName) => {
      setCity(cityName);  //updating the city state with the cityName parameter passed to the function
      try {
         setLoading(true);
         setError(null);
        const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${API_KEY}&units=imperial`);
        const data = await response.json();
        setWeatherData(data);     //updating the weatherData state with the fetched data;

        const foreCastresponse = await fetch( `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${API_KEY}&units=imperial`);
        const forecastData = await foreCastresponse.json();
          const dailyForecast = forecastData.list.filter(
          (item, index) => index % 8 === 0
        );     //(item, index) => index % 8 === 0: This condition means: "Only keep the forecast where the index is divisible by 8." Since the forecast is every 3 hours, every 8th item represents one forecast per day (3 hours × 8 = 24 hours).
        setForecast(dailyForecast);
      } catch (error) {
          setError("Couldnt fetch data,please try again")
      }
      finally {
    setLoading(false)

 }
    };

    useEffect(() => {
    fetchWeatherData(city);
  }, [city]);       
  //This is a very expensive operation,to prevent fetching on every render, we need to provide some dependencies to the useEffect. These dependencies (city) will determine when an API call is made to the open weather API.The city state is added as a dependency, so whenever the city state changes, the useEffect will run again and fetch the weather data for the new city. Also the cityName parameter is passed to the fetchWeatherData function to specify which city's weather data to fetch.
  
   function handleSearch(e) {
    e.preventDefault();
    fetchWeatherData(searchInput);
  }




    /*The UI will have 3 sections. 
    Header: this will show the city, temperature, and weather conditions.

    Weather details section: this section will show the Humidity and wind speed

    Forecast section: this will show the weather forecast for the next 5 days for each city. Each day will show the temperature and weather conditions (cloudy, sunny, overcast) and so on.

    Inside the return statement, let's start by adding a wrapper div.*/


    
  return (
    <>
      <form onSubmit={handleSearch} className="search-form">
        <input
          type="text"
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
          placeholder="Enter city name"
          className="search-input"
        />
        <button type="submit" className="search-button">
          Submit
        </button>
      </form>
      <div className="header">
        <h1 className="city">{weatherData?.name}</h1>
        <p className="temperature">{weatherData?.main?.temp}°F</p>
        <p className="condition">{weatherData?.weather?.[0]?.main}</p>
      </div>
      <div className="weather-details">
        <div>
          <p>Humidity</p>
          <p style={{fontWeight:"bold"}}>{Math.round(weatherData?.main?.humidity)}%</p>
        </div>
        <div>
          <p>Wind Speed</p>
          <p style={{fontWeight:"bold"}}>{Math.round(weatherData?.wind?.speed)} mph</p>
        </div>
      </div>
      <>
    <div className="forecast">
      <h2 className="forecast-header">5-Day Forecast</h2>
      <div className="forecast-days">
        {forecast.map((day, index) => (
          <div key={index} className="forecast-day">
            <p>
              {new Date(day.dt * 1000).toLocaleDateString("en-US", {
                weekday: "short",
              })}
            </p>
            <img
              src={`http://openweathermap.org/img/wn/${day.weather[0].icon}.png`}
              alt={day.weather[0].description}
            />
            <p>{Math.round(day.main.temp)}°F</p>
          </div>
        ))}
      </div>
    </div>
  </>
    </>
  );
}

export default App;