const apiKey ="eff534eab25896a20b3742d19bc17a19";
async function getWeather() {
    let city = document.getElementById("city-input").value;
    if (city === "") {
        alert("Please enter a city name!");
        return;
    }
    let url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
    try {
        let response = await fetch(url);
        if (!response.ok) {
            throw new Error("City not found!Please enter a valid city name.");
        }
        let data = await response.json();
        document.getElementById("city-name").innerText = data.name;
        document.getElementById("temperature").innerText = Math.round(data.main.temp) + "°C";
        document.getElementById("description").innerText = data.weather[0].description.toUpperCase();

    } catch (error) {
        document.getElementById("city-name").innerText = "Oops!";
        document.getElementById("temperature").innerText = "--°C";
        document.getElementById("description").innerText = error.message;
    }


}