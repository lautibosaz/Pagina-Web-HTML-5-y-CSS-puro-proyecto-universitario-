/*--------------------------------------------------Función Navegador--------------------------------------------------*/

function main() {

    document.querySelector(".boton-menu").addEventListener("click", mostrarMenu);

    function mostrarMenu() {
        document.querySelector(".navegador").classList.toggle("mostrar");
    }

}

if (document.querySelector(".boton-menu")) {
    main();
}

/*----------------------------------------Función cambio CLARO/OSCURO----------------------------------------*/

let toggle = document.querySelector("#claro-oscuro");
let label_cambio = document.querySelector("#label-cambio");
toggle.addEventListener("change", (event) => {
    let checked = event.target.checked;
    document.body.classList.toggle("body-light");
    if (checked) {
        label_cambio.classList.add("oscuro");
        label_cambio.innerHTML = "<i class='fas fa-moon icon'></i>";
    }
    else {
        label_cambio.classList.remove("oscuro");
        label_cambio.innerHTML = "<i class='fas fa-sun icon'></i>";
    }
})