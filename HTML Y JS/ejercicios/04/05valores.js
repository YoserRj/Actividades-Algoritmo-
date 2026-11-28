// sumar 5 numeros
// restar los 3 primeros numeros
// restar los 2 ultimos numeros
// multiplicar las restas
//dividir la suma inicial por la multiplicacion

const inputPrimer = document.getElementById("numeroprimero");
const inputSegundo = document.getElementById("numerodos");
const inputTercero = document.getElementById("numerotres");
const inputCuarto = document.getElementById("numerocuadro");
const inputquito = document.getElementById("numerocinco");
const cajaResultado = document.getElementById("resultado");

function calcular (){
    if (inputPrimer.value === "" || inputSegundo.value === "" || inputTercero.value === "" || inputCuarto.value === "" || inputquito.value === "") {
        cajaResultado.textContent = "Escribe los 5 valores";
        return;
    }

    const numeroprimero = Number(inputPrimer.value);
    const numerodos = Number(inputSegundo.value);
    const numerotres = Number(inputTercero.value);
    const numerocuadro = Number(inputCuarto.value);
    const numerocinco = Number(inputquito.value);


    // la suma de los 5 
    const sumaCind = numeroprimero + numerodos + numerotres + numerocuadro + numerocinco;

    // la resta de los 3 primeros
    const restTre = numeroprimero - numerodos - numerotres;

    // la resta de los 2 ultimos
    const resdos = numerocuadro - numerocinco;

    // la multiplicacion de las restas
    const multres = restTre * resdos;
    
    // la diivision

    const divMl = sumaCind / multres;

    // mostrar el resulta en la caja

    cajaResultado.innerHTML = "Suma de los 5 valores: <b>" + sumaCind + "<br></br>" +
    "resta de los 3 primeros valores: <b>" + restTre + "<br></br>" + "la resta de los dos ultimos digitos: <b>" + resdos +  "<br></br>" +
    "la multiplicacion de las restas: <b>" + multres +  "<br></br>" + "la division de la suma inicial con la multiplicacion: <b>" + divMl + "</b>";
}

inputPrimer.addEventListener("input", calcular);
inputSegundo.addEventListener("input", calcular);
inputTercero.addEventListener("input", calcular);
inputCuarto.addEventListener("input", calcular);
inputquito.addEventListener("input", calcular);
