// Buscamos el boton y el menu
var botonMenu = document.getElementById("botonMenu");
var navegacion = document.getElementById("navegacion");

// Comprobamos que los elementos existan
if (botonMenu && navegacion) {

    // Cuando hacemos clic en el boton
    botonMenu.addEventListener("click", function() {

        // Mostramos u ocultamos el menu
        navegacion.classList.toggle("mostrar");

        // Cambiamos el símbolo del boton
        if (navegacion.classList.contains("mostrar")) {
            botonMenu.textContent = "✕";
        } else {
            botonMenu.textContent = "☰";
        }
        

        
    });
}