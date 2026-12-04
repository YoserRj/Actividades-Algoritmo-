// calcular el area de un trapecio, 
// utiliza la formula A = ((B + b) * h) / 2

const valorBmay = document.getElementById("baseMayor");
const valorBmen = document.getElementById("baseMenor");
const valorAlt = document.getElementById("alturaT");
const resultado = document.getElementById("resultado");

// funcion para calcular el area del trapecio, Sirve para validar los datos, que no falta ninguno
function calcularAreaTrapecio() {
    if (valorBmay.value === "" || valorBmen.value === "" || valorAlt.value === "") {
        resultado.textContent = "Escribe los 3 valores";
        return;
    }

    // convertir los valores a numeros
    const baseMayor = Number(valorBmay.value);
    const baseMenor = Number(valorBmen.value);
    const altura = Number(valorAlt.value); 

    // calcular el area del trapecio
    const areaTrap = ((baseMayor + baseMenor) * altura) / 2;

    // mostrar el resultado en la caja
    resultado.innerHTML = "El área del trapecio es: <b>" + areaTrap + "</b>";
}

// agregar eventos de escucha a los inputs para que se calcule el área cuando se ingresen los valores
valorBmay.addEventListener("input", calcularAreaTrapecio);
valorBmen.addEventListener("input", calcularAreaTrapecio);
valorAlt.addEventListener("input", calcularAreaTrapecio); 