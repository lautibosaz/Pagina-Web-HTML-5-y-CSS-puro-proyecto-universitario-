"use strict"

/*----------------------------------------Función Tabla Dinámica----------------------------------------*/

const url = 'https://6675c61da8d2b4d072f1699c.mockapi.io/api/vinos';
document.querySelector("#boton-listaVinos").addEventListener("click", enviarDatos);
document.querySelector("#boton-editar").addEventListener("click", editarDatos);
document.querySelector("#boton-eliminar").addEventListener("click", eliminarDatos);

let msg = document.querySelector("#msg");

async function obtenerDatos() {

    const tabla = document.querySelector("#tabla-vinos");
    tabla.innerHTML = "<thead><th>ID</th><th>Vino</th><th>Historia</th><th>Precio</th></thead>";

    try {
        let respuesta = await fetch(url);
        let json = await respuesta.json();
        for (const vinoapi of json) {
            let nombre = vinoapi.nombre;
            let historia = vinoapi.historia;
            let precio = vinoapi.precio;
            tabla.innerHTML += '<tr><td>' + vinoapi.id + '</td><td>' + nombre + '</td><td>' + historia + '</td><td>' + precio + '</td></tr>';
        }

        console.log(json);
    }
    catch (error) {
        console.log(error);
    }
}

obtenerDatos();

async function enviarDatos() {

    let nombreVino = document.querySelector("#nombre-vino").value;
    let historiaVino = document.querySelector("#historia-vino").value;
    let precioVino = document.querySelector("#precio-vino").value;

    if (nombreVino === '' || historiaVino === '' || precioVino === '') {
        msg.innerHTML = "Todos los campos deben ser completados."
    }
    else {
        let nuevovino = {
            'nombre': nombreVino,
            'historia': historiaVino,
            'precio': parseInt(precioVino)
        };

        try {
            let respuesta = await fetch(url, {
                "method": "POST",
                "headers": { "Content-type": "application/json" },
                "body": JSON.stringify(nuevovino)
            });
            if (respuesta.status === 201) {
                msg.innerHTML = "La información se envió de forma correcta. Vuelva a cargar para ver la tabla actualizada."

                document.querySelector("#nombre-vino").value = '';
                document.querySelector("#historia-vino").value = '';
                document.querySelector("#precio-vino").value = '';
            }
            else {
                msg.innerHTML = "Error al enviar la información, intentélo de nuevo."
            }
        }
        catch (error) {
            console.log(error);
        }
    }
}

async function editarDatos() {

    let nombreVino = document.querySelector("#nombre-vino").value;
    let historiaVino = document.querySelector("#historia-vino").value;
    let precioVino = document.querySelector("#precio-vino").value;

    let fila = document.querySelector("#fila").value;

    if (nombreVino === '' || historiaVino === '' || precioVino === '' || fila === '') {
        msg.innerHTML = "Debe indicar el número de ID y completar todos los datos para editar un vino."
    }
    else {
        let nuevovino = {
            'nombre': nombreVino,
            'historia': historiaVino,
            'precio': parseInt(precioVino)
        };
        try {
            let respuesta = await fetch(url + "/" + fila, {
                "method": "PUT",
                "headers": { "Content-type": "application/json" },
                "body": JSON.stringify(nuevovino)
            });
            if (respuesta.status === 200) {
                msg.innerHTML = "La tabla se modificó de forma correcta. Vuelva a cargar para ver la tabla actualizada."

                document.querySelector("#nombre-vino").value = '';
                document.querySelector("#historia-vino").value = '';
                document.querySelector("#precio-vino").value = '';
            }
            else {
                msg.innerHTML = "Error al editar la información, intentélo de nuevo."
            }
        }
        catch (error) {
            console.log(error);
        }
    }
}

async function eliminarDatos() {
    let fila = document.querySelector("#fila").value;

    if (fila === '') {
        msg.innerHTML = "Debe indicar el número de ID para eliminarla."
    }
    else {
        try {
            let respuesta = await fetch(url + "/" + fila, {
                "method": "DELETE",
                "headers": { "Content-type": "application/json" },
            });
            if (respuesta.status === 200) {
                msg.innerHTML = "La tabla se modificó de forma correcta. Vuelva a cargar para ver la tabla actualizada."

                document.querySelector("#nombre-vino").value = '';
                document.querySelector("#historia-vino").value = '';
                document.querySelector("#precio-vino").value = '';
            }
            else {
                msg.innerHTML = "Error al eliminar la información, intentélo de nuevo."
            }
        }
        catch (error) {
            console.log(error);
        }
    }
}