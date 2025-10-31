
import  Card  from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Typography from "@mui/material/Typography";
import hotImage from "../assets/hot.jpg"
import coldImage from "../assets/cold.jpg"
import rainImage from "../assets/rain.jpg"




export default function InfoBox({info}){

    return(
       <div className="InfoBox">
       
        <div className="cardContainer">
        <Card sx={{maxWidth:345}}>
        <CardMedia
        component="img"
         
         image={
               info.humidity > 80 
            ? rainImage
             :info.temp >15 ? hotImage
             : coldImage}
         tittle="green iguana"
         sx={{ width:"100%", height:200, objectFit: "cover", borderRadius:"4px" }}
        />
        <CardContent>
            <Typography gutterBottom variant="h4" component="dev">
                  {info.city}
                
            </Typography>
            <Typography variant="body2" color="text.secondary" component="span" >
             <p><b>temperature : {info.temp}&deg;C</b></p>
             <p><b>Humidity : {info.humidity}</b></p>
             <p><b>Min Temp : {info.tempMin}&deg;C</b></p>
             <p><b>Max Temp : {info.tempMax}&deg;C</b></p>
             <p><b>The Weather can be describe as <i>{info.weather} 
             </i>feels like {info.feelslike}&deg;C</b></p>

            </Typography>
        </CardContent>
       

        </Card>
        </div> 
       </div>

    );

};

