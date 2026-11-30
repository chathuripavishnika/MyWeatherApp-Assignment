
const API_KEY = "481f19f8703afb6cbdc37a1ca9411220";

async function searchweather() {
    let city=document.getElementById("cityInput").value;
    let message=document.getElementById("message");
   
    if(city.trim()===""){
       message.innerHTML="Please enter a city name!";
        return;
   
    }

   try{
    message.innerHTML="Loa  ding...",

   let url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`;
    let response= await fetch(url);

    let deta = await response.json();

   
        if(!response.ok){
            throw new Error(DataTransfer.message);
   
        }

        document.getElementById("temperature").innerHTML = Math.round(data.main.temp) + "°C";

        document.getAnimations("condition").innerHTML = data.weather[0].description;

        document.getElementById("location").innerHTML=  "📍" +data.name + "," +data.sys.country;

        document.getElementById("humidity").innerHTML=data.main.humidity+"%";

        document.getElementById("wind").innerHTML=data.wind.speed + "m/s";

        document.getElementById("pressure").innerHTML=data.main.pressure+ "hpa";

        let weather = data.weather[0].main;

        let icon = document.getElementById("weatherIcon");

        if(weather==="Clear"){
            icon.innerHTML="☀️";
        }
        else if(weather==="Clouds"){
            icon.innerHTML="☁️";

        }

        else if(weather==="Rain" || weather==="Drizzle"){
            icon.innerHTML="🌧️";
        }

        else if(weather==="Thunderstorm"){
            icon.innerHTML="⛈️"";

        }

        else if(weather==="Snow"){
            icon.innerHTML="❄️";

        }

        else{
            icon.innerHTML="🌤️";
        }

        message.innerHTML="Weather details loaded successFully":
   }
   catch(error){
        message.innerHTML="city not found! Please try again.";

        console.log(error);

   }

 }