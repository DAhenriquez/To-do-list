/**
 * @fileoverview Funciones para To-Do list
 * @author [Dahenriquez]
 */

/**
 * Agrega una nueva tarea a la lista.
 * @description
 * 1. Obtiene el texto de la tarea desde el input.
 * 2. Valida que el texto no esté vacío.
 * 3. Crea el HTML para una nueva "tarjeta" de tarea.
 * 4. Agrega la tarjeta a la lista y aplica una animación de aparición.
 * 5. Limpia el campo de entrada y lo enfoca para la siguiente tarea.
 */
function addTask() {
    var taskInput = document.getElementById("input-text");
    var taskText = taskInput.value.trim();

    if (taskText === "") {
        alert("Por favor, ingresa un nombre para la tarea.");
        return;
    }

    var listElement = document.getElementById("list");
    var id_Box = "checkbox-" + Date.now(); 

    var card = "<div class='card'>";
    card += "<h3>" + taskText + "</h3>";
    card += "<div class='card-actions'>"; 
    card += "<input class='check-container' type='checkbox' id='" + id_Box + "' onclick='completedTask(this)'>";
    card += "<button class='deleteicon-container' onclick='deleteTask(this)'>X</button>";
    card += "</div>";
    card += "</div>";

    listElement.innerHTML += card;

    const newCard = listElement.lastElementChild;
    setTimeout(() => {
        newCard.classList.add("show");
    }, 50);

    taskInput.value = "";
    taskInput.focus();
}

/**
 * Marca una tarea como completada o incompleta.
 * @description
 * Al hacer clic en el checkbox, esta función encuentra la tarjeta de la tarea.
 * Si el checkbox está marcado, agrega una clase CSS para aplicar el estilo de "completado".
 * Si se desmarca, elimina la clase "completed".
 * @param {HTMLInputElement} checkbox - El elemento checkbox que desencadenó el evento.
 */
function completedTask(checkbox) {
    var cardElement = checkbox.closest(".card");
    if (checkbox.checked) {
        cardElement.classList.add("completed");
    } else {
        cardElement.classList.remove("completed");
    }
}

/**
 * Elimina una tarea de la lista.
 * @description
 * Al hacer clic en el botón de eliminar, esta función aplica una animación de "desaparición"
 * y, después de un breve retraso, remueve el elemento de la tarjeta.
 * @param {HTMLButtonElement} button - El botón que desencadenó el evento.
 */
function deleteTask(button) {
    var cardElement = button.closest(".card");
    cardElement.classList.add("fade-out");
    setTimeout(() => {
        cardElement.remove();
    }, 500); 
}

// Escucha el evento de "clic" en el botón de "Agregar tarea".
document.getElementById("button-1").addEventListener("click", addTask);

// Escucha el evento de "tecla presionada" en el campo de entrada de texto.
// Si la tecla es "Enter", llama a la función addTask() para agregar la tarea.
document.getElementById("input-text").addEventListener("keydown", function(e) {
    if (e.key === "Enter") {
        e.preventDefault();
        addTask();
    }
});
