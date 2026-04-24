let tareas = [];
let idCounter = 0;

const input = document.getElementById("inputTarea");
const boton = document.getElementById("btnAgregar");
const lista = document.getElementById("lista");
const error = document.getElementById("error");
const contador = document.getElementById("contador");
  
boton.addEventListener("click", agregarTarea);

function agregarTarea() {
  const texto = input.value.trim();

  if (texto === "") {
    mostrarError("La tarea no puede estar vacía");
    return;
  }

  if (texto.length > 50) {
    mostrarError("Máximo 50 caracteres");
    return;
  }

  error.textContent = "";

  const nuevaTarea = {
    id: idCounter++,
    texto: texto,
    completada: false
  };

  tareas.push(nuevaTarea);

  input.value = "";

  render();
}

function render() {
  lista.innerHTML = "";

  tareas.forEach((tarea) => {
    const li = document.createElement("li");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = tarea.completada;

    checkbox.addEventListener("change", function () {
      tarea.completada = this.checked;
      render();
    });

    const span = document.createElement("span");
    span.textContent = tarea.texto;

    if (tarea.completada) {
      span.style.textDecoration = "line-through";
    }

    li.appendChild(checkbox);
    li.appendChild(span);

    lista.appendChild(li);
  });

  actualizarContador();
}

function actualizarContador() {
  const total = tareas.length;
  const completadas = tareas.filter(t => t.completada).length;
  const pendientes = total - completadas;

  contador.textContent = `
    Total: ${total} | Completadas: ${completadas} | Pendientes: ${pendientes}
  `;
}

function mostrarError(msg) {
  error.textContent = msg;
}