const registro = document.getElementById("form_register");
const login = document.getElementById("form_login");

document.getElementById("show_login").addEventListener("click",()=>{
    registro.style.display="none";
    login.style.display="block";
})
document.getElementById("show_register").addEventListener("click",()=>{
    registro.style.display="block";
    login.style.display="none";
})

//enviar datos de regitro
registro.addEventListener("submit",async (e)=>{
    e.preventDefault();
    const data = {
        nombre: document.getElementById("reg_nombre").value,
        contraseña: document.getElementById("reg_contraseña").value,
        correo: document.getElementById("reg_correo").value
    };
    const res = await fetch("/api/register",{
        method:"POST",
        headers: {"Content-Type": "application/json"},
        body:JSON.stringify(data)
    });
    const result = await res.json();
    alert(result.message);
    if (result.message === "Login exitoso"){
        window.location.href = "/html/blog.html"
    }
});
// enviar el login
login.addEventListener("submit",async (e) =>{
    e.preventDefault();
    const data = {
        nombre: document.getElementById("log_nombre").value,
        contraseña: document.getElementById("log_contraseña").value
    };
    const res = await fetch("/api/login",{
        method: "POST",
        headers: {"Content-Type":"application/json"},
        body: JSON.stringify(data)
    });
    const result = await res.json();
    alert(result.message);
    if (result.message === "Login exitoso"){
        window.location.href = "/html/blog.html"
    }
});
