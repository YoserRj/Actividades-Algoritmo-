// Calcular el area de un rectángulo. 
// La formula es area = base * altura

const baseR = document.getElementById("base01");
const alturaR = document.getElementById("altura02");
const valorCAjr = document.getElementById("valorRes");

// Función para calcular el área del rectángulo
function calcularAreaRectangulo() {
  if (baseR.value === "" || alturaR.value === "") {
    valorCAjr.textContent = "Por favor, ingrese ambos valores (base y altura).";
    return;
    }

    // Convertir los valores a números
    const baseValor = Number(baseR.value);
    const alturaValor = Number(alturaR.value);

    // Calcular el área
    const areaR = baseValor * alturaValor;
    // Mostrar el resultado en la caja de resultado
    valorCAjr.innerHTML = "Área del rectángulo: <b>" + areaR + "</b>";
}  

// Agregar eventos para calcular el área cada vez que se escriba en los inputs
baseR.addEventListener("input", calcularAreaRectangulo);
alturaR.addEventListener("input", calcularAreaRectangulo);