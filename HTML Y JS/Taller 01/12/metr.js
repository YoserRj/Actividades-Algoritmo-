// conversion de metros Kilometros, hectometros, decametros, decimetros, centimetros y milimetros
// utiliza la formula A = (valor * 10) / 100

const metrosInput = document.getElementById("metros");
const resultado = document.getElementById("resultado");

// funcion para calcular la conversion de metros a otras unidades
function convertirMetros() {
    if (metrosInput.value === "") {
        resultado.textContent = "Escribe un valor en metros";
        return;
    }

    // convertir el valor a numero
    const metros = Number(metrosInput.value);

    // calcular las conversiones
    const kilometros = metros / 1000;
    const hectometros = metros / 100;
    const decametros = metros / 10;
    const decimetros = metros * 10;
    const centimetros = metros * 100;
    const milimetros = metros * 1000;

    // mostrar los resultados en la caja
    //comoillas invertidad y el signo de dolar para que se pueda poner el valor de la variable dentro de la cadena de texto
    resultado.innerHTML = `kilometros: <b>${kilometros}</b><br>
    hectometros: <b>${hectometros}</b><br>
    decametros: <b>${decametros}</b><br>
    decimetros: <b>${decimetros}</b><br>
    centimetros: <b>${centimetros}</b><br>
    milimetros: <b>${milimetros}</b>`;
}

// agregar evento de escucha al input para que se realice la conversion cuando se ingrese el valor
metrosInput.addEventListener("input", convertirMetros);