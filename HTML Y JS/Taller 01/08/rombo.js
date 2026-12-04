// calcular el area de un rombo, ultíliza 
// la formula A = (D * d) / 2

const valorDmen = document.getElementById("dmen");
const valorDmay = document.getElementById("dmay");
const cajaValor = document.getElementById("calTotal");

// funcion para calcular el area del rombo, Sirve para validar los datos, que no falta ninguno

function calcularArea() {
    if (valorDmen.value === "" || valorDmay.value === "") {
        cajaValor.textContent = "Escribe los 2 valores";
        return;
    }

    // convertir los valores a numeros
    const dmenor = Number(valorDmen.value);
    const dmayor = Number(valorDmay.value);

    // calcular el area del rombo

    const areaRom = (dmenor * dmayor) / 2;

    // mostrar el resultado en la caja

    cajaValor.innerHTML = "El área del rombo es: <b>" + areaRom + "</b>";
}

// agregar eventos de escucha a los inputs para que se calcule el área cuando se ingresen los valores
valorDmen.addEventListener("input", calcularArea);
valorDmay.addEventListener("input", calcularArea);