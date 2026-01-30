// seleccionar el contenedor root
const root = document.getElementById("root");

function App() {
  // Estado para el valor del imput
  let valorPrimero = "";
  let valorSegundo = "";

  // Estado para el resultado
  let resultado = 0;

  // estado para el error de la division o NaN
  let error = "";

  // crear input 1
  const input1 = document.createElement("input");
  input1.type = "number";
  input1.placeholder = "Num 1";
  input1.value = valorPrimero;

  const input2 = document.createElement("input");
  input2.type = "number";
  input2.placeholder = "Num 2";
  input2.value = valorSegundo;

  // creamos botones
  const buttonSuma = document.createElement("button");
  buttonSuma.textContent = "Suma";

  const buttonResta = document.createElement("button");
  buttonResta.textContent = "Resta";

  const buttonMulti = document.createElement("button");
  buttonMulti.textContent = "Multi";

  const buttonDiv = document.createElement("button");
  buttonDiv.textContent = "División";

  // crear textos de resultado y error
  const pResultado = document.createElement("p");
  pResultado.textContent = resultado;

  const pError = document.createElement("p");
  pError.textContent = error;

  function handleChange(e) {
    valorPrimero = e.target.value;
    input1.value = valorPrimero;
  }

  function handleChange2(e) {
    // Ojo esto me da un string
    valorSegundo = e.target.value;
    input2.value = valorSegundo;
  }

  function handleError() {
    error = "Hay algun error";
    pError.textContent = error;
  }

  function handleOperacion(operacion) {
    // limpiamos el error
    error = "";
    pError.textContent = error;

    // Si alguno de los imputs esta vacio que no se haga nada
    if (valorPrimero.trim() === "" || valorSegundo.trim() === "") {
      error = "Hay campos vacíos";
      pError.textContent = error;
      return;
    }

    // Pasamos los numero
    const num1 = parseFloat(valorPrimero);
    const num2 = parseFloat(valorSegundo);

    if (Number.isNaN(num1) || Number.isNaN(num2)) {
      error = "Ingrese solo valores numéricos";
      pError.textContent = error;
      return;
    }

    // Comprobamos que el num2 no sea 0
    if (operacion === "div" && num2 === 0) {
      error = "No se puede dividir entre 0";
      pError.textContent = error;
      return;
    }

    // resultadoi
    if (operacion === "suma") {
      res = num1 + num2;
    } else if (operacion === "resta") {
      res = num1 - num2;
    } else if (operacion === "multi") {
      res = num1 * num2;
    } else if (operacion === "div" && num2 !== 0) {
      res = num1 / num2;
    }

    resultado = res;
    pResultado.textContent = resultado;
  }

  // eventos
  input1.addEventListener("input", handleChange);
  input2.addEventListener("input", handleChange2);

  buttonSuma.addEventListener("click", () => handleOperacion("suma"));
  buttonResta.addEventListener("click", () => handleOperacion("resta"));
  buttonMulti.addEventListener("click", () => handleOperacion("multi"));
  buttonDiv.addEventListener("click", () => handleOperacion("div"));

  // montar en el DOM
  root.appendChild(input1);
  root.appendChild(buttonSuma);
  root.appendChild(buttonResta);
  root.appendChild(buttonMulti);
  root.appendChild(buttonDiv);
  root.appendChild(input2);
  root.appendChild(pResultado);
  root.appendChild(pError);
}

App();
