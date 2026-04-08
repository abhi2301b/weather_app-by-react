import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import "./SearchBox.css";
import { useState } from 'react';
export default function SearchBox({updateInfo}){
    let [city, setcity] = useState("");
    let API_URL = "https://api.weatherapi.com/v1/current.json";
    let API_KEY = "2ade612414e94ea0b8961259263003";
    let getWeatherInfo = async () => {
        let response = await fetch(`${API_URL}?key=${API_KEY}&q=${city}&aqi=no`);
        let data = await response.json();
        let result = {
            city : city,
            temp : data.current.temp_c,
            humidity : data.current.humidity,
            weather : data.current.condition.text
        }
        return result;
    }
    let handleChange = (evt) => {
        setcity(evt.target.value);
    }
    let handleSubmit = async (evt) => {
        evt.preventDefault();
        setcity("");
        let newInfo = await getWeatherInfo();
        updateInfo(newInfo);
    }
    return (
        <div className='SearchBox'>
            <form onSubmit={handleSubmit}>
                <TextField id="city" label="City Name" variant="outlined" required value={city} onChange={handleChange}/>
                <br></br>
                <br></br>
                <Button variant="contained" type='submit'>Search
                </Button>
            </form>
        </div>
    )
}