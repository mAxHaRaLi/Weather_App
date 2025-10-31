// import  TextField   from "@mui/material/TextField";
// import Button from "@mui/material/Button";
// import "./SearchBox.css";
// import { useState } from "react";


// export default function SearchBox({updateInfo}) {
//      let [city, setCity]=useState("");
//      let [error, setError]=useState(false);
//      const API_URL="https://api.openweathermap.org/data/2.5/weather";
//      const API_kEY="9dec845d8387d07cb39a10811273b461";

//      let getWeatherinfo= async () =>{
//         try{
//          let response = await fetch(`${API_URL}?q=${city}&appid=${API_kEY} &units=metric`);
         
//         let jsonResponse = await response.json();
       
//         let result={
//              city: jsonResponse.name,
//             temp : jsonResponse.main.temp,
//             tempMin : jsonResponse.main.tempMin,
//             tempMax : jsonResponse.main.tempMax,
//             humidity :jsonResponse.main.humidity,
//             feelslike:jsonResponse.main.feels_like,
//             weather :jsonResponse.weather[0].description,

//         };
//         console.log(result);
//         return result;

//         } catch(err){
//             throw err;
//         }
     
//     };

    

//     let handleCange =(evt)=>{
//         setCity(evt.target.value);
//     };

//     let handleSubmit = async (evt) =>{
//         try{
//         evt.preventDefault ();
//         console.log(city);
//         setCity("");
//         let newInfo= await getWeatherinfo();
//         updateinfo(newInfo);
//         } catch(err){
//             setError(true)
//         }
      

//     };
//     return(
//         <div className="SearchBox">
//             <h3>Search for Weather</h3>
//             <form onSubmit={handleSubmit}>
//                 <TextField id="City" label="City Name" variant="outlined" required value={city} 
//                 onChange={handleCange}/>
//                 <br></br>
//                 <br></br>
//                 <Button variant="contained" type="submit"> 
//                 Search
//                 </Button>
//                 {error && <p style={{color:"red"}}>No Such Place In Our API</p>}
//             </form>
//         </div>
//     )
// }

// ******************************************

import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import "./SearchBox.css";
import { useState } from "react";

export default function SearchBox({ updateInfo }) {
    const [city, setCity] = useState("");
    const [error, setError] = useState(false);
    const [loading, setLoading] = useState(false);
    const API_URL = "https://api.openweathermap.org/data/2.5/weather";
    const API_KEY = "9dec845d8387d07cb39a10811273b461"; // Fixed variable name (API_kEY → API_KEY)

    const getWeatherInfo = async () => {
        setLoading(true);
        try {
            // Removed the space before &units=metric
            const response = await fetch(`${API_URL}?q=${city}&appid=${API_KEY}&units=metric`);
            
            if (!response.ok) {
                const errorData = await response.json();
                console.error("API Error:", errorData);
                throw new Error(errorData.message || "Failed to fetch weather data");
            }
            
            const jsonResponse = await response.json();
            console.log("API Response:", jsonResponse);
            
            return {
                city: jsonResponse.name,
                temp: jsonResponse.main.temp,
                tempMin: jsonResponse.main.temp_min, // Fixed property name (tempMin → temp_min)
                tempMax: jsonResponse.main.temp_max, // Fixed property name (tempMax → temp_max)
                humidity: jsonResponse.main.humidity,
                feelsLike: jsonResponse.main.feels_like,
                weather: jsonResponse.weather[0]?.description,
            };
        } catch(err) {
            console.error("Fetch Error:", err);
            throw err;
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (evt) => {
        setCity(evt.target.value);
        setError(false);
    };

    const handleSubmit = async (evt) => {
        evt.preventDefault();
        if (!city.trim()) return;
        
        try {
            const newInfo = await getWeatherInfo();
            updateInfo(newInfo); // Fixed function name (updateinfo → updateInfo)
            setCity("");
        } catch(err) {
            setError(true);
        }
    };

    return (
        <div className="SearchBox">
            <h3>Search for Weather</h3>
            <form onSubmit={handleSubmit}>
                <TextField 
                    id="city"
                    label="City Name"
                    variant="outlined"
                    required
                    value={city}
                    onChange={handleChange} // Fixed function name (handleCange → handleChange)
                    error={error}
                    helperText={error ? "Failed to get weather data. Try again." : ""}
                    disabled={loading}
                />
                <br /><br />
                <Button 
                    variant="contained" 
                    type="submit"
                    disabled={loading}
                >
                    {loading ? "Searching..." : "Search"}
                </Button>
            </form>
        </div>
    );
}



