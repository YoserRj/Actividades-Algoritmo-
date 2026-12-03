// calcular el area de un rectángulo. la formula es area = base * altura

const base = document.getElementById("ladoA");
const altura = document.getElementById("ladoB");
const resultado = document.getElementById("calReult");

// función para calcular el área del rectángulo
function calcularAreaRectangulo() {
  if (base.value === "" || altura.value === "") {
    resultado.textContent = "Por favor, ingrese ambos valores (base y altura).";
    return;
  }

  // Convertir los valores a números
  const baseValor = Number(base.value);
  const alturaValor = Number(altura.value);

    // Calcular el área
    const area = baseValor * alturaValor;

    // Mostrar el resultado en la caja de resultado
    resultado.innerHTML = "Área del rectángulo: <b>" + area + "</b>";
}

// Agregar eventos para calcular el área cada vez que se escriba en los inputs
base.addEventListener("input", calcularAreaRectangulo);
altura.addEventListener("input", calcularAreaRectangulo);