// seleccionar el contenedor root
const root = document.getElementById("root");

// crear estado del fondo de la pagina
let color = "#222222";

// funcion para cambiar el color del fondo
function getRandomColor() {
  const colors = ["#222222", "blue", "green", "red", "purple", "pink"];
  const randomColor = Math.floor(Math.random() * colors.length);
  return colors[randomColor];
}

// cambiar el color del fondo de la pagina
function handleClick() {
  color = getRandomColor();
  document.body.style.backgroundColor = color;
}

function resetColor() {
  color = "#222222";
  document.body.style.backgroundColor = color;
}

// crear boton cambiar color
const buttonChange = document.createElement("button");
buttonChange.textContent = "Cambiar el color";
buttonChange.addEventListener("click", handleClick);

// crear boton resetear color
const buttonReset = document.createElement("button");
buttonReset.textContent = "Resetear Color";
buttonReset.style.marginLeft = "10px";
buttonReset.addEventListener("click", resetColor);

// añadir botones al DOM
root.appendChild(buttonChange);
root.appendChild(buttonReset);
