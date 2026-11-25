//operador && (y)
// declara variable con Let y definio variable a y b
let a, b;
a = 20;
b = 30;

//imprimir en pantalla, en pantalla va imprimir boolean verdaro o falso
document.write(a == b);

// nueva varibaale
let continente, edad;
// prompt ingresar algo
continente = prompt("Ingrese su continente: ");
edad = prompt ("Ingrese su edad: ");

// condicion, si se cumple 
// si el contienete es igual america y la edad mayor o igual 18 escribir eres un adulto americano
// && la y se debe cumplir las dos condiciones
if (continente == "America" && edad >= 18) {
    document.write ("Eres un adulto Americano");
}else{
    document.write ("o no eres adulto, o no eres Americano");
}
