// seleccionar el contenedor root
const root = document.getElementById("root");

function App() {
  // estado para el valor introducido
  let valor = "";

  // Estado lista
  let lista = [];

  // leer localStorage al inicio
  const guardado = localStorage.getItem("tareas"); // devuelve string o null
  if (guardado) {
    const listaParseada = JSON.parse(guardado);
    lista = listaParseada;
  }

  // crear input
  const input = document.createElement("input");
  input.type = "text";
  input.value = valor;
  input.placeholder = "Tarea";

  // crear botones
  const buttonAgregar = document.createElement("button");
  buttonAgregar.textContent = "Agregar";

  const buttonLimpiar = document.createElement("button");
  buttonLimpiar.textContent = "Limpiar";

  // crear titulo
  const h2 = document.createElement("h2");
  h2.textContent = "Lista:";

  // crear lista ul
  const ul = document.createElement("ul");

  function guardarLocalStorage() {
    localStorage.setItem("tareas", JSON.stringify(lista));
  }

  function handleChange(e) {
    valor = e.target.value;
    input.value = valor;
  }

  function handleClick() {
    const valorLimpio = valor.trim();

    if (valorLimpio === "") return;

    // Creamos una nueva tarea
    const nuevaTarea = {
      id: Date.now(),
      text: valorLimpio,
      hecha: false,
    };

    lista = [...lista, nuevaTarea];
    valor = "";
    input.value = valor;

    guardarLocalStorage();
    renderLista();
  }

  function handleLimpiar() {
    lista = [];
    valor = "";
    input.value = valor;

    guardarLocalStorage();
    renderLista();
  }

  function handleDelete(id) {
    lista = lista.filter((tarea) => tarea.id !== id);

    guardarLocalStorage();
    renderLista();
  }

  function handleHecha(id) {
    lista = lista.map((tarea) => {
      if (tarea.id !== id) return tarea;
      return { ...tarea, hecha: !tarea.hecha };
    });

    guardarLocalStorage();
    renderLista();
  }

  function renderLista() {
    ul.innerHTML = "";

    lista.forEach((tarea) => {
      const li = document.createElement("li");

      const span = document.createElement("span");
      span.textContent = tarea.text;
      span.style.textDecoration = tarea.hecha ? "line-through" : "none";
      span.style.marginRight = "10px";

      const buttonHecha = document.createElement("button");
      buttonHecha.textContent = "Hecha";
      buttonHecha.addEventListener("click", () => handleHecha(tarea.id));

      const buttonBorrar = document.createElement("button");
      buttonBorrar.textContent = "Borrar";
      buttonBorrar.addEventListener("click", () => handleDelete(tarea.id));

      li.appendChild(span);
      li.appendChild(buttonHecha);
      li.appendChild(buttonBorrar);

      ul.appendChild(li);
    });
  }

  // eventos
  input.addEventListener("input", handleChange);
  buttonAgregar.addEventListener("click", handleClick);
  buttonLimpiar.addEventListener("click", handleLimpiar);

  // montar en el DOM
  root.appendChild(input);
  root.appendChild(buttonAgregar);
  root.appendChild(buttonLimpiar);
  root.appendChild(h2);
  root.appendChild(ul);

  // primera pintada
  renderLista();
}

App();
