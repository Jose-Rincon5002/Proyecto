const form = document.getElementById("donorForm");
const message = document.getElementById("message");

form.addEventListener("submit", function(e){

    e.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const blood = document.getElementById("blood").value;

    if(name === "" || email === "" || blood === ""){

        message.textContent = "Completa todos los campos";
        message.style.color = "red";

    }else{

        message.textContent = "Registro exitoso";
        message.style.color = "green";

        form.reset();
    }

});