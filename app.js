const buscador = document.querySelector("#buscador");
const boton = document.querySelector("#btn_busqueda");
const main = document.querySelector("main");

const API_KEY = "69902c6c30a342d6b7e163258241906";

const getWeather = async (ciudad) => {
	const data = await fetch(
		`https://api.weatherapi.com/v1/current.json?key=69902c6c30a342d6b7e163258241906&q=${ciudad}&aqi=no`,
	);
    const dataJSON = await data.json();
   
    main.innerHTML = `
        <h2>${dataJSON.location.name} - ${dataJSON.location.country}</h2>
        <h3>${dataJSON.current.temp_c}º</h3>
        <img src="${dataJSON.current.condition.icon}" alt="${dataJSON.current.condition.text}"/>
        <p>${dataJSON.current.humidity}%</p>
    `
};

getWeather("Madrid")

boton.addEventListener("click", () => {
    const ciudad = buscador.value;
    getWeather(ciudad)
    buscador.value = ""
})

document.addEventListener("DOMContentLoaded", () => {
    navigator.geolocation.getCurrentPosition((pos) => {
        const coord = `${pos.coords.latitude},${pos.coords.longitude}`
        if(coord){
            getWeather(coord)
        } else{
            getWeather("London")
        }
    })
})