// seleccionar el contenedor root
const root = document.getElementById("root");

function App() {
  const animales = [
    "Perro",
    "Periquito",
    "Perdiz",
    "Gato",
    "Gallina",
    "Gacela",
    "Tigre",
    "Tiburón",
    "Tifón",
    "León",
    "Lobo",
    "Lombriz",
    "Rana",
    "Ratón",
    "Rata",
    "Mono",
    "Morsa",
    "Murciélago",
    "Caballo",
    "Cabra",
  ];

  // Estado para el imput
  let valor = "";

  // crear input
  const input = document.createElement("input");
  input.type = "text";
  input.placeholder = "Escribe";
  input.value = valor;

  // crear contenedor y ul
  const div = document.createElement("div");
  const ul = document.createElement("ul");

  // funcion para pintar lista filtrada
  function renderLista() {
    const animalesFiltrados = animales.filter((value) =>
      value.toLowerCase().includes(valor.toLowerCase()),
    );

    ul.innerHTML = "";

    animalesFiltrados.forEach((item) => {
      const li = document.createElement("li");
      li.textContent = item;
      ul.appendChild(li);
    });
  }

  function handleChange(e) {
    valor = e.target.value;
    input.value = valor;
    renderLista();
  }

  input.addEventListener("input", handleChange);

  // montar en el DOM
  div.appendChild(ul);
  root.appendChild(input);
  root.appendChild(div);

  // primera pintada
  renderLista();
}

App();
