import SearchBox from './SearchBox'
import InfoBox from './InfoBox'
import { useState } from 'react'
export default function WeatherApp(){
    const [WeatherInfo, setWeatherInfo] = useState({
        city : "Bhilwara",
        temp : 27,
        humidity : 44,
        weather : "Sunny",
    })
    let updateInfo = (newInfo) => {
        setWeatherInfo(newInfo);
    }
    return(
        <div style={{textAlign : "center"}}>
          <h1>Weather App</h1>
          <SearchBox updateInfo={updateInfo}/>
          <InfoBox info={WeatherInfo}/>
        </div>
    )
}