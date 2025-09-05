// ver si tiene conexion a wifi
function estadoconexion() {
    const indicador = document.getElementById('offline');
    if (navigator.onLine) {
        indicador.classList.remove('show');
    } else {
        indicador.classList.add('show');
    }
}

window.addEventListener('onLine', estadoconexion);
window.addEventListener('offline', estadoconexion);

estadoconexion();

// funcion cargar ultima busqueda
function cargarultimaciudad() {
    const ultimaciudadguardada = localStorage.getItem('ultimaciudad');
    if (ultimaciudadguardada) {
        document.getElementById('ultimaciudad').textContent = ultimaciudadguardada;
        document.getElementById('ultimabusqueda').style.display = 'block';
    }
}
window.addEventListener('load', cargarultimaciudad); 


// consultar clima
function Consultarclima(){
    const Ciudad = document.getElementById('Ciudad').value;
    // en caso de que no ponga nada
    if(!Ciudad) {
        alert('ingresa una ciudad primero');
        return;
    }
    const Api = '4740babf04528c2996d5d4c6420a7b8b';
    const Url = `https://api.openweathermap.org/data/2.5/weather?q=${Ciudad}&appid=${Api}&units=metric&lang=es`;
    
    // para describir el clima y sus imagenes
    const imagenes = {
        'cielo claro': '../img/soleado.png',
        'pocas nubes': '../img/nublado.png',
        'nubes dispersas': '../img/nublado.png',
        'nubes rotas': '../img/nublado.png',
        'lluvia ligera': '../img/lluvioso.png',
        'lluvia moderada': '../img/lluvioso.png',
    };

    fetch(Url)
    .then(Response => {
        if (!Response.ok) {
            throw new Error('ciudad no encontrada o error en la solicitud');
        }
        return Response.json();
    })
    .then(data => {
        const resultado = document.getElementById("resultadoclima");
        const descripcionClima = data.weather[0].description.toLowerCase();
        const rutaimagen = imagenes[descripcionClima] || '../img/soleado.png';
        
        resultado.innerHTML = `
            <h2 class="ciudad">${data.name}</h2>
            <img src="${rutaimagen}" alt="${descripcionClima}" class="clima">
            <p>Temperatura:<span class="temperatura">${data.main.temp}°C</span></p>
            <h1 class="has-text-info">
                ${data.weather[0].description}
            </h1>
            <p>Humedad: <span class="humedad">${data.main.humidity}%</span></p>
        `;
        resultado.classList.add('show');
    })
    .catch(error => {
        console.log('error', error);
        alert(error.message);
    });
}