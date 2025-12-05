async function getWeather() {
            const city = document.getElementById("cityInput").value;
            const apiKey = "3e67ebc2560ef488b9cc50bd717b9f23";
            const url = 
                `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
}