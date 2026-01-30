// seleccionar el contenedor root
const root = document.getElementById("root");

// primero creamos un estado para gestionar el valor del input
let valor = ""; // default = vacio

// Lista vacia
let lista = []; // default = array vacio

// crear input
const input = document.createElement("input");
input.type = "text";
input.placeholder = "Añade algo";

// funcion para setear el valor nuevo
function handleChange(e) {
  valor = e.target.value;
}

input.addEventListener("input", handleChange);

// boton de añadir a la lista
const buttonAgregar = document.createElement("button");
buttonAgregar.textContent = "Agregar";
buttonAgregar.style.marginLeft = "10px";

// boton limpiar
const buttonLimpiar = document.createElement("button");
buttonLimpiar.textContent = "Limpiar";
buttonLimpiar.style.marginLeft = "10px";

// titulo lista
const tituloLista = document.createElement("h3");
tituloLista.textContent = "Lista de cosas:";

// lista ul
const ul = document.createElement("ul");

// funcion para pintar la lista
function renderLista() {
  ul.innerHTML = "";

  lista.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = item;
    ul.appendChild(li);
  });
}

// Funcion para añadir a la lista los valores una vez clicado en el boton
function handleClick() {
  const texto = valor.trim();
  if (texto === "") return;

  lista = [...lista, texto];
  valor = "";
  input.value = "";

  renderLista();
}

// Funcion para limpiar la lista
function handleLimpiar() {
  lista = [];
  renderLista();
}

buttonAgregar.addEventListener("click", handleClick);
buttonLimpiar.addEventListener("click", handleLimpiar);

// añadir todo al DOM
root.appendChild(input);
root.appendChild(buttonAgregar);
root.appendChild(buttonLimpiar);
root.appendChild(tituloLista);
root.appendChild(ul);
