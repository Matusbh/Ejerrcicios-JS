// seleccionar el contenedor root
const root = document.getElementById("root");

// creamos estado para contar los clicks
let contar = 0;

// crear texto del contador
const texto = document.createElement("h3");
texto.textContent = "Clicks:" + contar;

// funcion para manejar el incremento del contador
function handleClick() {
  contar = contar + 1;
  texto.textContent = "Clicks:" + contar;
}

// funcion para borrar
function resetear() {
  contar = 0;
  texto.textContent = "Clicks:" + contar;
}

// crear boton click
const buttonClick = document.createElement("button");
buttonClick.textContent = "Click";
buttonClick.addEventListener("click", handleClick);

// crear boton reset
const buttonReset = document.createElement("button");
buttonReset.textContent = "Reset";
buttonReset.style.marginLeft = "10px";
buttonReset.addEventListener("click", resetear);

// añadir elementos al DOM
root.appendChild(texto);
root.appendChild(buttonClick);
root.appendChild(buttonReset);
