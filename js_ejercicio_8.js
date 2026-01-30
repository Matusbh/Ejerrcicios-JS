// seleccionar el contenedor root
const root = document.getElementById("root");

function App() {
  // Estado del input
  let valor = "";

  // crear titulo
  const h3Titulo = document.createElement("h3");
  h3Titulo.textContent = "Contador de Palabras y Caracteres";

  // crear textarea
  const textarea = document.createElement("textarea");
  textarea.value = valor;
  textarea.placeholder = "Escribe...";
  textarea.rows = 6;
  textarea.cols = 40;

  // crear contadores
  const h3Caracteres = document.createElement("h3");
  h3Caracteres.textContent = "Caracteres: 0";

  const h3Palabras = document.createElement("h3");
  h3Palabras.textContent = "Palabras: 0";

  function renderContadores() {
    const valorLimpio = valor.replaceAll(" ", "");
    const valorLimpioDos = valorLimpio.replaceAll("\n", "");
    const numCaracter = valorLimpioDos.length;

    const listaPalabras = valor.trim().split(" ");
    const filtradoPalabras = listaPalabras.filter(
      (palabra) => palabra.trim() !== "",
    );

    const numPalabras = filtradoPalabras.length;

    h3Caracteres.textContent = "Caracteres: " + numCaracter;
    h3Palabras.textContent = "Palabras: " + numPalabras;
  }

  function handleChange(e) {
    valor = e.target.value;
    textarea.value = valor;
    renderContadores();
  }

  // eventos
  textarea.addEventListener("input", handleChange);

  // montar en el DOM
  root.appendChild(h3Titulo);
  root.appendChild(textarea);
  root.appendChild(h3Caracteres);
  root.appendChild(h3Palabras);

  renderContadores();
}

App();
