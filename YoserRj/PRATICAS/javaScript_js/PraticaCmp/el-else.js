// la Let es para decalra variable, que puede cambiar de valor mas adelante
let nombre, edad
// el prompt permite que el usuario esciba
nombre = prompt("Ingrese su nombre: ");
edad = prompt ("Ingresa su edad: ");

// estee parseInt, lo convierte un numero entero
edad = parseInt(edad);

//entre parentesis evalua o que se cumpla lo que esta alli dentro
if (edad >= 18) {
    // evalua que si la edad ingresa es igual o mayor a 18 debe
    // document.write: permite aparezca el texto en la pagina web
    document.write("Bienvenido!", nombre);//debe imprimir en pantalla
    //else se escibe en la lleve que termina el if, para segir la sintaxis
    // de otra manera, si es menor de edad
}else{
    // verifica si es menor
    if (edad < 18) {
        //imprimir en pantalla lo siguiente
        document.write(nombre, "eres menor de edad");
    }
    //en este caso el siguiente else se escibe debajo
    else{
        document.write("No has ingresado Datos");
    }

}