var searchBtn = document.getElementById("searchBtn");
var cityInput = document.getElementById("cityInput");
var apiKey = "1be528070d464035af3120234250311";
var weatherArr = [];

if (navigator.geolocation) {
  navigator.geolocation.getCurrentPosition(
    function (position) {
      var lat = position.coords.latitude;
      var lon = position.coords.longitude;
      var city = lat + "," + lon;
      getWeather(city);
    },
    function () {
      getWeather("Cairo");
    },
    { enableHighAccuracy: true, timeout: 1000, maximumAge: 0 }
  );
} else {
  getWeather("Cairo");
}

function getWeather(city) {
  var myRequest = new XMLHttpRequest();
  var url =
    "https://api.weatherapi.com/v1/forecast.json?key=" +
    apiKey +
    "&q=" +
    city +
    "&days=3";

  myRequest.open("GET", url);
  myRequest.send();

  myRequest.onreadystatechange = function () {
    if (myRequest.readyState === 4) {
      var data = JSON.parse(myRequest.response);

      if (data.error) {
        var weatherContainer = document.getElementById("weatherContainer");
        weatherContainer.innerHTML = `
                    <h2 class="text-white">City not found</h2>
                    <p class="text-white">Please enter a valid city name</p>
                `;
        return;
      }

      weatherArr = data.forecast.forecastday;
      displayAllDays(weatherArr, data.location,data.current);
    }
  };
}


function getFullWindDirection(shortDir) {
    var directions = {
        N: "North",
        NNE: "North-Northeast",
        NE: "Northeast",
        ENE: "East-Northeast",
        E: "East",
        ESE: "East-Southeast",
        SE: "Southeast",
        SSE: "South-Southeast",
        S: "South",
        SSW: "South-Southwest",
        SW: "Southwest",
        WSW: "West-Southwest",
        W: "West",
        WNW: "West-Northwest",
        NW: "Northwest",
        NNW: "North-Northwest"
    };
    return directions[shortDir] }


function displayAllDays(weatherArr, location, current) {
  var weatherContainer = document.getElementById("weatherContainer");
  weatherContainer.innerHTML = [];

  for (var i = 0; i < weatherArr.length; i++) {
    var day = weatherArr[i];
    var date = new Date(day.date);
    var dayName = date.toLocaleDateString("en-US", { weekday: "long" });
    var monthName = date.toLocaleDateString("en-US", { month: "long" });
    var dayNumber = date.getDate();
    var icon = day.day.condition.icon;

    if (i === 0) {
      var details = `
      <div class=" card-1  col-lg-4 px-0 border-0 text-white ">

                    <div class="day  pb-2 pt-0  ">

                    <div class="cardTitle-1 d-flex justify-content-between align-content-center mb-0 px-3">
                    <h5 class=" ps-2   pe-3 text-center"> ${dayName} </h5>
                    <h5 class="   pe-3 text-center">  ${dayNumber} ${monthName}</h5>
                    </div>

                    <div class="ps-3">
                    <p class="pt-5 pb-0 mb-0 fs-5 ps-2 fst-italic  "  ><strong>${location.name},${location.country}</strong></p>
                    <p class="mainTemp fw-bolder py-0 my-0" > ${current.temp_c}°C</p>
                    <img class="w-25 py-0 my-0" src="${current.condition.icon}" alt="${current.condition.text}" class="icon">
                    <p  class="text-primary"  > ${current.condition.text}</p>

                    <div class="  d-flex">
                    <p class="pe-3  fs-6"><i class="fa-solid fa-umbrella pe-1 fs-5"></i></i> ${current.humidity}%</p>
                    <p class="pe-3 fs-6"><i class="fa-solid fa-wind  pe-1 fs-5"></i> ${current.wind_kph}km/h </p>
                    <p class="pe-3 fs-6"><i class="fa-solid fa-compass pe-1  fs-5  "></i> ${getFullWindDirection(current.wind_dir)}</p>
                    
                    </div>
                    </div>
                    </div>
                    </div>
                
            `;
    } else if(i===1) {
      var details = `
      <div class=" card-2  col-lg-4 px-0   border-0  text-white rounded-0 text-center">
                <div class="day simple-day">
                    <div class="cardTitle-2">
                    <h5 class=" mb-5 py-1" >${dayName}</h5>
                    </div>
                    <img class="img2 pb-4 pt-3 " src="${icon}" alt="${day.day.condition.text}" class="icon">
                    <p class=" fs-4 mb-0 fw-bold"> Max: ${day.day.maxtemp_c}°C 
                    <p class="fs-5 fw-light"> Min: ${day.day.mintemp_c}°C 
                    <p class="text-primary pb-5 pt-3 ">${day.day.condition.text}</p>
                    
                </div>
            `;
    }else  {
      var details = `
      <div class=" card-3  col-lg-4 px-0   border-0  text-white rounded-0 text-center">
                <div class="day simple-day">
                    <h5 class="cardTitle-3 mb-5 py-1" >${dayName}</h5>
                    <img class="img2 pb-4 pt-3 " src="${icon}" alt="${day.day.condition.text}" class="icon">
                    <p class=" fs-4 mb-0 fw-bold"> Max: ${day.day.maxtemp_c}°C 
                    <p class="fs-5 fw-light"> Min: ${day.day.mintemp_c}°C 
                    <p class="text-primary pb-5 pt-3 ">${day.day.condition.text}</p>
                    
                </div>
            `;
    }

    weatherContainer.innerHTML += details;
  }
}

searchBtn.addEventListener("click", function () {
  var city = cityInput.value.trim();
  if (city !== "") {
    getWeather(city);
  } else {
    getWeather("Cairo");
  }
});

cityInput.addEventListener("input", function () {
    var city = cityInput.value.trim();

    if (city.length >= 1) {
        getWeather(city);
    }
});