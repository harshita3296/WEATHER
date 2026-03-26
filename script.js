const apiKey = "c147b5f20795ff1d26a0bb9e1300961b";
        const apiURL = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

        const searchBox = document.querySelector("#search input");
        const searchBtn = document.querySelector("#search button");
        const weatherIcon = document.querySelector(".img");

        async function checkWeather(place) {
            const response = await fetch(apiURL + place + `&appid=${apiKey}`);

            if(response.status == 404){
                document.querySelector(".error").style.display = "block";
                document.querySelector(".container").style.display = "none";
            } else {
            var data = await response.json();    //it contain the data about weather of particular city

            console.log(data);

            document.querySelector(".place").innerHTML = data.name;
            document.querySelector(".temp").innerHTML = Math.round(data.main.temp) + "°c";
            document.querySelector(".humadity").innerHTML = data.main.humidity + "%";
            document.querySelector(".wind").innerHTML = data.wind.speed + " km/hr";

            if(data.weather[0].main == "Clouds"){
                weatherIcon.src = "cloudy.png";
            } else if(data.weather[0].main == "Clear"){
                weatherIcon.src = "sun.png";
            } else if(data.weather[0].main == "Rain"){
                weatherIcon.src = "rainy-day.png";
            } else if(data.weather[0].main == "Drizzle"){
                weatherIcon.src = "storm.png";
            }
            

            document.querySelector(".weather").style.display = "j"
            document.querySelector(".error").style.display = "none";
            }
        }
        searchBtn.addEventListener("click",() => {
            checkWeather(searchBox.value);
        })
    