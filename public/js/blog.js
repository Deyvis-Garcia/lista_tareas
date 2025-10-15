const api = "http://localhost:3000/api/tareas"; 
const blogRegistro = document.getElementById("form_blog");
const blogLista = document.getElementById("list_tareas");
//datos de el usuario para editar sus datos
const userLista = document.getElementById("datos-user");
const listaUser = document.getElementById("usuario");
const formUser = document.getElementById("form-user");

document.getElementById("show_user").addEventListener("click",(e)=>{
    e.preventDefault();
    listaUser.style.display="block";
    cargarUsuarios()
})

document.getElementById("btn_register").addEventListener("click",()=>{
    blogRegistro.style.display="block"
});
document.addEventListener("submit",(e)=>{
    e.preventDefault()
    blogRegistro.style.display="none"
});
async function vereficarSesion() {
    const res = await fetch("/auth");
    const data = await res.json();
    if(!data.legend){
        alert("Debes iniciar sesion");
        window.location.href = "/html/index.html"
    }else{
        console.log("Usuario connectado con ID: ",data.userId)
        cargarTareas();
    }
}
const idInput = document.getElementById("id-tarea");
const tituloInput = document.getElementById("titulo");
const contenidoInput = document.getElementById("contenido");
const fechaCulminacionInput = document.getElementById("fecha_cul");
// formater fecha 
function formaterFecha(fechaMysql){
    let fecha = new Date(fechaMysql);
    let dia = fecha.getDate().toString().padStart(2,"0");
    let mes = (fecha.getMonth()).toString().padStart(2,"0");
    let anio = fecha.getFullYear();
    let horas = fecha.getHours().toString().padStart(2,"0");
    let minutos = fecha.getMinutes().toString().padStart(2,"0");
    let segundos = fecha.getSeconds().toString().padStart(2,"0");
    return `${dia}/${mes}/${anio} ${horas}:${minutos}:${segundos}`
}
// cargar tareas al inicio
async function cargarTareas() {
    const res =  await fetch(api);
    const data = await res.json();
    blogLista.innerHTML = "";
    data.forEach((blog,index )=> {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${index + 1}</td>
      <td>${blog.titulo}</td>
      <td>${blog.contenido}</td>
      <td>${formaterFecha(blog.fecha_creacion)}</td>
      <td>${formaterFecha(blog.fecha_culminacion)}</td>
      <td class="btn-blog">
        <button onclick="editarTarea(${blog.id_tarea}, '${blog.titulo}', '${blog.contenido}', '${blog.fechac_culminacion}')">Editar</button>
        <button onclick="eliminarTarea(${blog.id_tarea})">Eliminar</button>
      </td>
    `;
    blogLista.appendChild(tr);
  })
}
blogRegistro.addEventListener("submit",async e =>{
    e.preventDefault();
    const datos = {
        titulo: tituloInput.value,
        contenido: contenidoInput.value,
        fechaCulminacion: fechaCulminacionInput.value

    };
    if (idInput.value){
        // actualizar
        await fetch(`${api}/${idInput.value}`,{
            method: "PUT",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify(datos)
        });
    }else{
        //crear
        await fetch(api,{
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify(datos)
        });
    }
    blogRegistro.reset();
    idInput.value = "";
    cargarTareas();
});

// Editar tareas
function editarTarea(id,titulo,contenido,fechaCulminacion){
    blogRegistro.style.display="block"
    idInput.value = id;
    tituloInput.value = titulo;
    contenidoInput.value = contenido;
    fechaCulminacionInput.value = fechaCulminacion;
};
//Eliminar tareas
async function eliminarTarea(id) {
    await fetch(`${api}/${id}`,{method: "DELETE"});
    cargarTareas();
};
//Al iniciar cargar los datos
cargarTareas()
// listar usuarios
async function cargarUsuarios() {
    const res = await fetch(`/api/users`);
    const user = await res.json();
    userLista.innerHTML = "";
    const li = document.createElement("li");
    li.innerHTML = `
        ${user.nombre}
        <button onclick="editarUser('${user.nombre}','${user.contraseña}','${user.email}')">Editar</button>
        <button onclick="eliminarUser()">Eliminar</button>
        `;
    userLista.appendChild(li);
};
//editar
function editarUser(nombre,contraseña,correo){
    formUser.style.display="block"
    document.getElementById("edit_nombre").value = nombre;
    document.getElementById("edit_contraseña").value = contraseña;
    document.getElementById("edit_correo").value = correo;
}
//guardar cambios de edicion
formUser.addEventListener("submit",async (e)=> {
    e.preventDefault();
    const data ={
        nombre: document.getElementById("edit_nombre").value,
        contraseña: document.getElementById("edit_contraseña").value,
        correo: document.getElementById("edit_correo").value
    };
    const res = await fetch(`/api/users`,{
        method: "PUT",
        headers: {"Content-Type":"application/json"},
        body: JSON.stringify(data)
    });
    const result = await res.json();
    alert(result.message);
    cargarUsuarios();
    formUser.reset();
    formUser.style.display = "none";
});
// Eliminar usuario
async function eliminarUser() {
    if(confirm("¿Seguro que deseas eliminar tu cuenta?")){
        const res = await fetch(`/api/users`,{method: "DELETE"});
        alert("Usuario eliminado")
        window.location.href = "/html/index.html"
    };
};