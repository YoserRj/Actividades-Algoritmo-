// CONVERSION DE PESO A DOLAR Y CONVERTIR EN EURO
// utiliza la formula A = (valor * 10) / 100

// valor de dolor y euro en pesos colombianos
const valorDolar = 3.250;
const valorEuro = 4.200;

const valorPeso = document.getElementById("pesoC");
const cajaValor = document.getElementById("resultado");

// funcion para calcular el area del rombo, Sirve para validar los datos, que no falta ninguno

function calcularPeso() {
    if (valorPeso.value === "") {
        cajaValor.textContent = "Escribe el valor del peso";
        return;
    }

    // convertir los valores a numeros
    const peso = Number(valorPeso.value);
    
    const dolar = peso * valorDolar;
    const euro = peso * valorEuro;

    // mostrar el resultado en la caja
    cajaValor.innerHTML = `el valor en dolar es: <b>${dolar}</b> y el valor en euro es: <b>${euro}</b>`;
}

// agregar eventos de escucha a los inputs para que se calcule el área cuando se ingresen los valores
valorPeso.addEventListener("input", calcularPeso);