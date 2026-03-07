// Selección de elementos
const form = document.getElementById("form-tarea");
const input = document.getElementById("texto-tarea");
const lista = document.getElementById("lista-tareas");
const botonDark = document.getElementById("toggleDark");

let tareas = [];

// Cargar tareas guardadas
window.addEventListener("DOMContentLoaded", function() {
    const guardadas = localStorage.getItem("tareas");
    if (guardadas) {
        tareas = JSON.parse(guardadas);
        tareas.forEach(t => addTareaToDOM(t));
    }
});

// Agregar tarea al presionar "Añadir"
form.addEventListener("submit", function(e) {
    e.preventDefault();
    const texto = input.value.trim();
    if (texto === "") return;

    tareas.push(texto);
    addTareaToDOM(texto);
    localStorage.setItem("tareas", JSON.stringify(tareas));
    input.value = "";
});

// Función para agregar al DOM
function addTareaToDOM(texto) {
    const li = document.createElement("li");
    li.className = "flex justify-between items-center bg-white dark:bg-gray-800 p-3 rounded shadow";

    li.innerHTML = `
        <span>${texto}</span>
        <button class="bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600">Eliminar</button>
    `;

    li.querySelector("button").addEventListener("click", function() {
        li.remove();
        tareas = tareas.filter(t => t !== texto);
        localStorage.setItem("tareas", JSON.stringify(tareas));
    });

    lista.appendChild(li);
}

// Alternar modo oscuro
botonDark.addEventListener("click", function() {
    document.documentElement.classList.toggle("dark");
});