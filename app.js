const contenedor = document.getElementById("contenedor")
const btnCrear = document.getElementById("crear")

let personas = []


async function obtenerPersonas(){
    const response= await fetch("personas.json");
    personas= await response.json();

    renderizar(personas) //array
}

function renderizar(){
    contenedor.innerText =""

    personas.forEach(persona => {
        const card = document.createElement("div")
        card.classList.add("card")

    card.innerHTML =`
    <h3>${persona.nombre}</h3>
    <p>${persona.edad}</p>
    <p>${persona.ciudad}</p>
    `

    contenedor.appendChild(card)
});
}

btnCrear.addEventListener("click", ()=>{
    const nombre = document.getElementById("nombre").value //el contenido con value
    const edad = document.getElementById("edad").value
    const ciudad = document.getElementById("ciudad").value

    const nuevaPersona = {
        id:personas.length+1,
        nombre,
        edad,
        ciudad
    }

    personas.push(nuevaPersona)

    renderizar()

});

obtenerPersonas(); //renderizar o mostrar
