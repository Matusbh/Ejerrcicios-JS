// seleccionar el contenedor root
const root = document.getElementById("root");

function App() {
  let contra = "";
  let valor = "";

  const caracter =
    "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%";

  // crear titulo
  const h3Titulo = document.createElement("h3");
  h3Titulo.textContent = "Contraseña aleatoria";

  // crear input
  const input = document.createElement("input");
  input.type = "number";
  input.value = valor;
  input.placeholder = "longuitud";

  // crear botones
  const buttonGenerar = document.createElement("button");
  buttonGenerar.textContent = "Generar";

  const buttonBorrar = document.createElement("button");
  buttonBorrar.textContent = "Borrar";

  // crear resultado
  const h3Resultado = document.createElement("h3");
  h3Resultado.textContent = "Tu contraseña es: " + contra;

  function handleClick() {
    contra = "";
    h3Resultado.textContent = "Tu contraseña es: " + contra;

    const numValor = +valor;

    // No me hace falta comprobar si esta vacio porque al convertirlo a numero el vacio se convierte en 0 y eso ya lo compruebo aqui
    if (numValor <= 4) {
      contra = "Debes introducir una longuitud mayor a 4";
      h3Resultado.textContent = "Tu contraseña es: " + contra;
      return;
    }

    // esto recorre de uno en uno el valor de caracteres hasta la longuitud selccionada por el usuario
    const lista = [];

    for (let i = 0; i < numValor; i++) {
      // Numero aleatorio hasta el max de caracteres del valor caracter
      const numAleatorio = Math.floor(Math.random() * caracter.length);
      // Con cada iteracion genra un numero aleatorio y ese numero aleatorio sera el indice del caracter que corresponda y esto se va a repetir las veces que ponga el usuario en el valor
      lista.push(caracter[numAleatorio]);
    }

    const newContra = lista.join("");

    contra = newContra;
    h3Resultado.textContent = "Tu contraseña es: " + contra;
  }

  function handleChange(e) {
    valor = e.target.value;
    input.value = valor;
  }

  function handleDelete() {
    contra = "";
    valor = "";
    input.value = valor;
    h3Resultado.textContent = "Tu contraseña es: " + contra;
  }

  input.addEventListener("input", handleChange);
  buttonGenerar.addEventListener("click", handleClick);
  buttonBorrar.addEventListener("click", handleDelete);

  // montar en el DOM
  root.appendChild(h3Titulo);
  root.appendChild(input);
  root.appendChild(buttonGenerar);
  root.appendChild(buttonBorrar);
  root.appendChild(h3Resultado);
}

App();
