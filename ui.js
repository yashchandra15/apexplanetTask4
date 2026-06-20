export function displayWeather(data) {

    const weatherDiv =
        document.getElementById("weatherResult");

    weatherDiv.innerHTML = `
        <h3>${data.name}</h3>

        <p>🌡 Temperature:
        ${data.main.temp} °C</p>

        <p>💧 Humidity:
        ${data.main.humidity}%</p>

        <p>🌬 Wind Speed:
        ${data.wind.speed} m/s</p>

        <img
        src="https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png"
        alt="Weather Icon">
    `;
}

export function displayError(message) {

    document.getElementById("weatherResult")
        .innerHTML = `<p>${message}</p>`;
}