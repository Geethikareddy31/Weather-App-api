async function getWeather() {
    const city = document.getElementById("city").value;

    const geoResponse = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${city}`
    );

    const geoData = await geoResponse.json();

    console.log(geoData);
    
    if (!geoData.results) {
        document.getElementById("result").innerText =
            "City not found!";
        return;
    }

    const latitude = geoData.results[0].latitude;
    const longitude = geoData.results[0].longitude;

    console.log(latitude);
    console.log(longitude);

    const weatherResponse = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,wind_speed_10m`
    );

    const weatherData = await weatherResponse.json();

    console.log(weatherData);

    document.getElementById("result").innerHTML = `
        Temperature : ${weatherData.current.temperature_2m} °C <br>
        Humidity : ${weatherData.current.relative_humidity_2m}% <br>
        Wind Speed : ${weatherData.current.wind_speed_10m} km/h
    `;

}