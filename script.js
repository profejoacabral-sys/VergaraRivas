//menu con respuesta (responsive)
const toggle = document.getElementById("menu-toggle")
const menu = document.getElementById("menu");

if (toggle) {
    toggle.addEventListener("click",() => {
        menu.classList.toggle("active");
    });
}

// Boton con con alerta en la pagina de inicio
function alerta() {
    alert("¡Gracias por visitar Ratatto X!");
}

// Validacion simple del formulario en contacto.html
const form = document.querySelector("form");
if (form) {
    form.addEventListener("submit", (e)=> {
        e.preventDefault();
    const email = form.querySelector('input [type="email"]').value;
    if (!email) {
        alert("Por favor ingrese un email valido");
        return;
    }
    alert("Mensaje enviado correctamente (simulado)");
    form.reset();
});
}
