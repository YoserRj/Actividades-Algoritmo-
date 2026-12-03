// hallar el area de un triangulo
// formula At = (b*h)/2

const valorPrimero = document.getElementById("base");
const valorSegundo = document.getElementById("altura");
const cajaValor = document.getElementById("resultado");


function calcular () {
    if (valorPrimero.value === "" || valorSegundo.value === "") {
        cajaValor.textContent = "Escribe 2 valores";
        return;
    }

    const base = Number(valorPrimero.value);
    const altura = Number(valorSegundo.value);

    // la formula de area
    const aretri = (base*altura)/2;

    cajaValor.innerHTML = "el area del triangulo es: <b>" + aretri + "</b>";
}

valorPrimero.addEventListener("input", calcular);
valorSegundo.addEventListener("input", calcular);