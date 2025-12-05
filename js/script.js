async function getWeather() {
            const city = document.getElementById("cityInput").value;
            const apiKey = "3e67ebc2560ef488b9cc50bd717b9f23";
            const url = 
                `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

            try {
                const response = await fetch(url);
                const data = await response.json();

                // Basic demo (from documentation)
                const temp = data.main.temp;
                const desc = data.weather[0].description;

                // Expanded beyond the tutorial:
                const humidity = data.main.humidity;
                const wind = data.wind.speed;
                const icon = data.weather[0].icon;

                document.getElementById("output").innerHTML = `
                    <h2>Weather in ${data.name}</h2>
                    <p><strong>Temperature:</strong> ${temp}°C</p>
                    <p><strong>Description:</strong> ${desc}</p>
                    <p><strong>Humidity:</strong> ${humidity}%</p>
                    <p><strong>Wind Speed:</strong> ${wind} m/s</p>
                    <img src="https://openweathermap.org/img/wn/${icon}@2x.png" alt="weather icon">
                `;
            } catch (error) {
                document.getElementById("output").innerHTML = 
                    "<p>Error retrieving data. Check your API key or city name.</p>";
            }
            }