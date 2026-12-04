// Suma 3 valores, debe mostra los mensajes al usuario, imprimir los valores 
// y el resultado de la suma

//busca en html los inputs 
const inputPrimer = document.getElementById("primerValor");
const inputSegundo = document.getElementById("segundoValor");
const inputTercero = document.getElementById("tercerValor");
// esta es la caja de abajo donde aparece el resultado
const cajaResultado = document.getElementById("resultado");

// crea una funcion para poner los valores en el cuadro asignado de html
// si falta algun valor no se calcula.
function calcular() {
    // Si el valor es vacio o nada, por cada uno de los valores, retornar o no hacer nada
    if (inputPrimer.value === ""|| inputSegundo.value === ""|| inputTercero.value === "") {
        // esta no escribir los 3 valores no hace nadaa
        cajaResultado.textContent = "Favor ingresar los 3 valores";
        return;
    }

    // este esto permite que solo sea numero enteros para cada uno de los valores
    const primerValor = Number(inputPrimer.value);
    const segundoValor = Number(inputSegundo.value);
    const tercerValor = Number(inputTercero.value);

    // suma de los 3 valores 
    //crea una variable de sumatotal o sumaValor, para dar resulto y aparezca esta variable
    const sumaTotal = primerValor + segundoValor + tercerValor;

    // muestra el resultado en la caja, para que aparezca en la pagina
cajaResultado.innerHTML = "suma de los 3 valores: <b>" + sumaTotal;
}

// cada vez que se escribe en cualquier input se ejecuta la funcion calcular.
inputPrimer.addEventListener("input",calcular);
inputSegundo.addEventListener("input",calcular);
inputTercero.addEventListener("input",calcular);