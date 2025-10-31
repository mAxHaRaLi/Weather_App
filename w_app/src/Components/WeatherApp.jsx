
import SearchBox from './SearchBox';
import InfoBox from './InfoBox';
import { useState } from 'react';
export default function WeatherApp(){
    const [weatherInfo ,setweatherInfo]=useState({

            city:"swat",
            temp : 25.5,
            tempMin :25.05 ,
            tempMax :25.05 ,
            humidity: 47,
            feelslike:24.24,
            weather:"haze",
           
    });
    let updateinfo =(newInfo)=>{
        setweatherInfo(newInfo);
    }
    return(
        <div style={{textAlign:"center"}}>
        <h2>Weather App</h2>
        <SearchBox updateinfo={updateinfo}/>
        <InfoBox info={weatherInfo}/>
        </div>
    )
};