const apikey="9dd986b40cd3fd5a14570d10e2fb65ad";
const apiurl="https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

const searchBox=document.querySelector(".search input");
const searchbtn=document.querySelector(".search button");
const weatherimg=document.querySelector(".weather-img");

 async function checkweather(city) {
    const response=await fetch(apiurl +city + `&appid=${apikey}`);
    if(response.status==404){
        document.querySelector(".error").style.display="block";
         document.querySelector(".weather").style.display="none";

    }else{
 var data = await response.json();
    console.log(data);

document.querySelector(".city").innerHTML=data.name;
 document.querySelector(".temp").innerHTML=Math.round(data.main.temp )+ "°C";
 document.querySelector(".humidity").innerHTML=data.main.humidity + "%";
 document.querySelector(".wind").innerHTML=data.wind.speed +"km/hr";
 

 if(data.weather[0].main=="Clouds"){
    weatherimg.src="clouds.png";
 }else if(data.weather[0].main=="Clear"){
    weatherimg.src="clear.png";
 }else if(data.weather[0].main=="Rain"){
    weatherimg.src="rain.png";
 }else if(data.weather[0].main=="Drizzle"){
    weatherimg.src="drizzle.png";
 }else if(data.weather[0].main=="Mist"){
    weatherimg.src="mist.png";
 }
 document.querySelector(".weather").style.display="block";
   document.querySelector(".error").style.display="none";

 }

    }
   
 searchbtn.addEventListener("click",()=>{
    checkweather(searchBox.value);
 });

