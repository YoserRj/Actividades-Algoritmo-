// calcular el 10% de un valor, ultíliza 
// la formula A = (valor * 10) / 100

const valor = document.getElementById("numero");
const cajaValor = document.getElementById("resultado");

// funcion para calcular el 10% de un valor, Sirve para validar los datos, que no falta ninguno

function calcularPorcentaje() {
    if (valor.value === "") {
        cajaValor.textContent = "Escribe un valor";
        return;
    }

    // convertir los valores a numeros
    const numero = Number(valor.value);

    // calcular el 10% del valor
    const porcentaje = (numero * 0.10);

    // mostrar el resultado en la caja

    cajaValor.innerHTML = "El 10% del valor es: <b>" + porcentaje + "</b>"; 
}

// agregar eventos de escucha a los inputs para que se calcule el 10% cuando se ingrese el valor
valor.addEventListener("input", calcularPorcentaje); 