"use strict"

/*----------------------------------------Función Formulario----------------------------------------*/

const MAX = 2;
let arrCaptcha = [];

function numAletorio(arrCaptcha) {
    for (let i = 0; i < MAX; i++) {
        arrCaptcha[i] = Math.floor(Math.random() * 10) + 1;
    }
    document.querySelector("#captcha").textContent = "Por favor ingrese el resultado de la suma de para enviar el formulario: " + arrCaptcha[0] + " + " + arrCaptcha[1];
}

numAletorio(arrCaptcha);

function verificarRespuesta(event) {
    event.preventDefault();
    let respuestaCorrecta = arrCaptcha[0] + arrCaptcha[1];
    let respuestaUsuario = parseInt(document.querySelector("#sumacaptcha").value);



    if (isNaN(respuestaUsuario)) {
        document.querySelector("#sumacaptcha").value = "";
        document.querySelector("#verificado").textContent = "Debe ingresar una respuesta válida.";
        numAletorio(arrCaptcha);
    }
    else if (respuestaUsuario !== respuestaCorrecta) {
        document.querySelector("#sumacaptcha").value = "";
        document.querySelector("#verificado").textContent = "La respuesta fue incorrecta. Por favor intentélo de nuevo.";
        numAletorio(arrCaptcha);
    }
    else if (respuestaUsuario === respuestaCorrecta) {
        document.querySelectorAll("input").forEach(function (input) {
            input.value = "";
        });
        document.querySelector("#textoFormulario").value = "";
        document.querySelector("#verificado").innerHTML = "Captcha verificado correctamente. Lo contactaremos a la brevedad.";
    }
}

document.querySelector("form").addEventListener("submit", verificarRespuesta);