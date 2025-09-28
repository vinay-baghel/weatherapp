const apiKey = "670cf7b45886147c8396e4a68095a3f7";
const apiURL =
  "https://api.openweathermap.org/data/2.5/weather?&units=metric&q=";
async function weather(city) {
  const response = await fetch(apiURL + city + `&appid=${apiKey}`);
  let data = await response.json();
  document.querySelector(".deg").innerHTML = data.main.temp + "&deg;C";
  document.querySelector(".cityname").innerHTML = data.name;
  document.querySelector(".humidity").textContent = data.main.humidity + "%";
  document.querySelector(".wind").textContent = data.wind.speed + "km/h";
  console.log(data);
  
  let weathername = document.querySelector(".weathername");
  weathername.innerHTML = data.weather[0].main;

  let weatherimg = document.querySelector(".weather");
  if (data.weather[0].main == "Clear") {
    weatherimg.src = "clear.png";
  } else if (data.weather[0].main == "Clouds") {
    weatherimg.src = "cloudy.png";
  }
}

const searchinput = document.querySelector(".card input");
const searchbtn = document.querySelector(".card button");
searchbtn.addEventListener("click", function () {
  weather(searchinput.value);
});
