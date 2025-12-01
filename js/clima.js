function obtenerClima() {
    const ciudad = document.getElementById('ciudad').value.trim();

    if (ciudad === "") {
        alert("Por favor ingresa una ciudad.");
        return;
    }

    const apiKey = "a83bd9b8fsdf9s8d7f68asd7f8as7df"; 
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${ciudad}&appid=${apiKey}&units=metric&lang=es`;

    fetch(url)
        .then(response => {
            if (!response.ok) {
                throw new Error("Ciudad no encontrada o error en la API.");
            }
            return response.json();
        })
        .then(data => {
            console.log(data);

            // Extraemos datos
            const nombreCiudad = data.name;
            const temperatura = data.main.temp;
            const humedad = data.main.humidity;
            const descripcion = data.weather[0].description;

            // Mostramos en pantalla
            document.getElementById("nombre-ciudad").textContent = nombreCiudad;
            document.getElementById("temp").textContent = temperatura + " °C";
            document.getElementById("humedad").textContent = humedad + " %";
            document.getElementById("descripcion-clima").textContent = descripcion;

            // Mostrar la sección
            document.getElementById("resultado-clima").style.display = "block";
        })
        .catch(error => {
            console.error(error);
            alert("Error al obtener los datos. Revisa la ciudad ingresada.");
        });
}



