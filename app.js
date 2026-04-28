/*
function saludar (){
console.log("Soda Stereo Ecos")
}


function darkMode(){
    console.log("SE ACTIVO EL DARK MODE")
    document.body.classList.toggle("dark")
}
function cambio(){
    console.log("cambio activo")
    document.getElementById("titulo").innerHTML= "cambio"
}
   */ 




async function obtenerPokemon() {
const respuesta = await fetch("https://pokeapi.co/api/v2/pokemon/charmander");
const datos = await respuesta.json()
console.log(datos) 

}

