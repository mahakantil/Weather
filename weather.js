const container= document.querySelector('.container');
const search = document.querySelector('.search-bar button');
const weathercontainer= document.querySelector('.weather-container');

search.addEventListener('click',()=>{
    const APIKey='45e30bc2976522f6cb5aec68bbcd1601';
    const city=document.querySelector('.search-bar input').value;
    if(city=="")
return;

fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${APIKey}`).then(response=>response.json()).then(json=>{

const image=document.querySelector('.weather-container img');
const cloud= document.querySelector('.weather-container .cloud');
const cloudysky=document.querySelector('.weather-container .cloudysky');

switch(json.weather[0].main){
case 'Clear':
  image.src='C:\Users\mycom\OneDrive\Desktop\javascript\clear.png';
  break;  
  case 'Rain':
    image.src='C:\Users\mycom\OneDrive\Desktop\javascript\rain.png';
    break;  
    case 'Clouds':
  image.src='C:\Users\mycom\OneDrive\Desktop\javascript\clouds.png';
  break;  
  case 'Mist':
  image.src='C:\Users\mycom\OneDrive\Desktop\javascript\mist.png';
  break;  
  case 'Snow':
  image.src='C:\Users\mycom\OneDrive\Desktop\javascript\snow.png';
  break;  

       default:
        image.src='C:\Users\mycom\OneDrive\Desktop\javascript\clear.png';
        break; 

}

cloud.innerHTML=`${parseInt(json.main.temp-273.15)}°C`;
cloudysky.innerHTML=`${json.weather[0].description}`


})


})