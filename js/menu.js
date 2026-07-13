document.addEventListener("DOMContentLoaded", () => {

    const botonMenu = document.getElementById("menu-btn");
    const menu = document.getElementById("menu");

    if (botonMenu && menu) {
        botonMenu.addEventListener("click", () => {
            menu.classList.toggle("activo");
        });
    }

});