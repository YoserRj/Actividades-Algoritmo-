// calcular area de un círculo
//  utiliza la formula A = π * r^2

const valorRadio = document.getElementById("radio");
const cajaResultado = document.getElementById("resultado");

// funcion para calcular el area del círculo, Sirve para validar los datos, que no falta ninguno
function calcularAreaCirculo() {
    if (valorRadio.value === "") {
        cajaResultado.textContent = "Escribe el valor del radio";
        return;
    }

    // convertir el valor a numero
    const radio = Number(valorRadio.value);

    // calcular el area del círculo
    // math.PI: es numero pi, math.pow: eleva un numero a una potencia
    // Math.pow(radio, 2): eleva el radio al cuadrado, elva
    const aCirl = Math.PI * Math.pow(radio, 2);

    // mostrar el resultado en la caja
    cajaResultado.innerHTML = "El área del círculo es: <b>" + aCirl + "</b>";
}

// agregar eventos de escucha al input para que se calcule el área cuando se ingrese el valor
valorRadio.addEventListener("input", calcularAreaCirculo);