window.addEventListener("load", () => {
    const usuarioGuardado = localStorage.getItem("usuario");
    const passwordGuardado = localStorage.getItem("password");

    if (usuarioGuardado) {
        document.getElementById("usuario").value = usuarioGuardado;
    }
    if (passwordGuardado) {
        document.getElementById("password").value = passwordGuardado;
    }
});

function login() {
    const usuario = document.getElementById("usuario").value.trim();
    const password = document.getElementById("password").value.trim();
    const mensaje = document.getElementById("mensaje");

    const userCorrecto = "Johendrick";
    const passCorrecto = "0812";

    if (usuario === userCorrecto && password === passCorrecto) {
        localStorage.setItem("usuario", usuario);
        localStorage.setItem("password", password);
        localStorage.setItem("loginTime", Date.now());

        imprimirLocalStorage();

        mensaje.style.color = "green";
        mensaje.textContent = "¡Inicio de sesión exitoso!";

        setTimeout(() => {
            window.location.href = "main.html";
        }, 5000);
    } else {
        mensaje.style.color = "red";
        mensaje.textContent = "Usuario o contraseña incorrectos.";
    }
}

function imprimirLocalStorage() {
    console.log("=== DATOS EN LOCALSTORAGE ===");
    console.log("Usuario:", localStorage.getItem("usuario"));
    console.log("Password:", localStorage.getItem("password"));
    console.log("Login Time:", new Date(Number(localStorage.getItem("loginTime"))));
}
