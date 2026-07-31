const boton = document.getElementById("btnContacto");

boton.addEventListener("click", function(){

    document.getElementById("contacto").scrollIntoView({
        behavior:"smooth"
    });

});

const formulario = document.querySelector("form");

formulario.addEventListener("submit", function(e){

    e.preventDefault();

    alert("Gracias por comunicarte conmigo. Te responderé lo más pronto posible.");

    formulario.reset();

});