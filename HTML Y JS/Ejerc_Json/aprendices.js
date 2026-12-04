// crea una funcion para dibujar una tabla en base a los datos de json
// (recibne el objeto)

function renderizar(aprendiz) {
    //crea  una variable llamada fila, la crea vacia
    let filas = "";
    

    // utiliza la sintaxis for, es como recorre, o ciclo esta que se cumpla
    // una entries es corruboracion de entreda
    for (const [clave, valor] of Object.entries(aprendiz)) {
        // si el contenido es igual a valor que valor es igual a vacio o 
        // valor es igual a null, que nada, o valor es igual un valor indefinido
        const contenido = (valor ===""|| valor === null|| valor === undefined)
        // em permite visualmente centra el texto a algo; lleva énfasis o acento semántico dentro de una frase.
        ? "<em>sin dato</em>"
        : valor;

        // llama la variable fila para que incremente
        // tr y tb: celdas de una tabla
        /*celda o tabla de encabezado: muestra untecto en negrita y centrado*/
        /* aqui va las palabras del encabezado de la tabla*/
        /*dentro de tabla de cada casilla pone los datos de json*/
        filas +=`
            <tr> 
                <th>${clave}</th> 
                <td>${contenido}</td> 
            <tr/>
        `;
    }
    
    // getElementById: permite ir al html y llamar al id asinado. innerHTML permite modificar el documento 
    // esta son las especificaciones de la tabla esta dandole el bordado 1 de grosor y de espacio 6 estos son pixeles
    // le permite unir lineas adyacentes 
    document.getElementById("salida").innerHTML=`
    <table border="1" cellPadding="6"  style="border-collapse: collapse;">
        <thead>
            <tr><th>Campo</th><th>Valor</th></tr>
        </thead>
        <tbody>${filas}</tbody>
    </table>
    `;
}

// Cargar el Json y luego renderizr, la tabla de informacion mia o la base de datos
// esta async funcion permite devolver,resultado asincronos, await si lanza un error 
// lo devuelve a una promise, await solo funcione dentro de esta funcion
// promise: resultado enventual una operación asincrona; cumplir o rechazar 
async function cargarAprendiz() {
    try{
        const respuesta = await fetch("aprendices.json");
        if (!respuesta.ok) {
            throw new Error (`Error ${respuesta.status}: No se encontró el archivo`);
        }

        const aprendiz = await respuesta.json();
        renderizar(aprendiz);
    } catch(error) {
        console.error(error);
        document.getElementById("salida").textContent = "No se pudo carga los datos: " + error.message; 
    }
    
}

cargarAprendiz();