const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");
const path = require("path");
const session = require("express-session")

const app = express();
const PORT = 3000;

app.use(cors());
app.use(session({secret: "secreto123",resave:false,saveUninitialized: false}))
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "html", "index.html"));
});
app.get("/auth",(req,res) =>{
    if(req.session.userId){
        res.json({legend: true, userId: req.session.userId});
    }else{
        res.json({legend:false})
    }
})


//conexion a la base de datos
const db = mysql.createConnection({
    host:"localhost",
    user:"root",
    password:"",
    database:"blog_personal"
})
// Probar la conexión
db.connect(err =>{
    if (err) throw err;
    console.log("connectado correctamente a MYSQL!")
});
// crud usuarios
//crear al usuario
app.post("/api/register",(req,res)=>{
    const {nombre,contraseña,correo} = req.body;
    //verificar si el usuario existe
    const checksql = "SELECT * FROM usuario WHERE nombre = ? OR contraseña =? OR email =?";
    db.query(checksql,[nombre,contraseña,correo],(err,result) =>{
        if(err) return res.status(500).json({message:"Error en la validacion"});
        if (result.length > 0){
            return res.status(400).json({message: "El usuario ya existe"});
        }
        // si no existe la guardamos
        const insertsql = "INSERT INTO usuario (nombre,contraseña,email) VALUES (?,?,?)";
        db.query(insertsql,[nombre,contraseña,correo], (err2) =>{
            if (err2) return res.status(500).json({message: "Error al regitrar"});
            res.json({message: "usuario ingresado correctamente"})
        });
    });
});
//login
app.post("/api/login",(req,res)=>{
    const {nombre,contraseña} = req.body;
    const sql = "SELECT * FROM usuario WHERE nombre = ? AND contraseña = ?";
    db.query(sql,[nombre,contraseña],(err,result)=>{
        if (err) return res.json({message: "Error al iniciar sesion"});
        if (result.length > 0){
            req.session.userId = result[0].id_usuario;
            res.json({message:"Login exitoso" , user:result[0]})
        }else{
            res.json({message: "Usuario o contraseña incorrectos "})
        }
    });
});
// Obtener el usuario logueado
app.get("/api/users", (req, res) => {
    const sql = "SELECT * FROM usuario WHERE id_usuario = ?";
    db.query(sql, [req.session.userId], (err, result) => {
        if (err) return res.status(500).json({ message: "Error al obtener usuario" });
        if (result.length === 0) return res.status(404).json({ message: "Usuario no encontrado" });
        res.json(result[0]);
    });
});

//actualizar el usuario
app.put("/api/users",(req,res)=>{
    const id = req.session.userId;
    const {nombre,contraseña,correo} = req.body;
    //verificamos si el usuario existe
    const checksql = "SELECT * FROM usuario WHERE(nombre = ? OR email = ?) AND id_usuario != ?";
    db.query(checksql,[nombre,correo,id],(err,result) =>{
        if(err) return res.status(500).json({message: "Error el usuario en la validacion"});
        if (result.length > 0){
            return res.status(400).json({message: "El usuario con ese nombre y correo ya existe "})
        }
        //si no hay duplicados lo actualizamos
        const sql = "UPDATE usuario SET nombre = ?, contraseña = ?, email = ? WHERE id_usuario = ?";
        db.query(sql,[nombre ,contraseña,correo,id],(err) =>{
            if(err) return res.status(500).json({message: 'Error al actualizar Usuario'});
            res.json({message: "usuario actualizado correctamente"})
        });
    });
});
// Eliminar usuario
app.delete("/api/users",(req,res) =>{
    const sql = "DELETE FROM usuario WHERE id_usuario = ?";
    db.query(sql,[req.session.userId],(err) =>{
        if (err) return res.json({message: "Error al eliminar usuario"});
        req.session.destroy();
        res.json({message: "usuario eliminado"})
    });
});
//crear tareas
app.post("/api/tareas",(req,res) =>{
    const {titulo,contenido,fechaCulminacion} = req.body;
    const userId = req.session.userId;
    if(!userId)return res.status(401).json({message:"No autorizado"});

    const sql = "INSERT INTO tareas (id_usuario,titulo,contenido,fecha_culminacion) VALUES (?,?,?,?)";
    db.query(sql,[userId,titulo,contenido,fechaCulminacion],(err,result) =>{
        if (err) return res.json({message: "Error al obtener las tareas"});
        res.json({message: "Tarea creada", id_tarea: result.insertId});
    });
});
// seleccionar todo
app.get("/api/tareas",(req,res) =>{
    const userId = req.session.userId;
    if(!userId)return res.status(401).json({message:"No autorizado"});

    db.query("SELECT * FROM tareas WHERE id_usuario = ?",[userId],(err,result) =>{
        if (err) return res.json({messge:"Error el obtener las tareas"});
            res.json(result);
    });
});
// actualizar tareas
app.put("/api/tareas/:id",(req,res)=>{
    const {titulo,contenido,fechaCulminacion} = req.body;
    const {id} = req.params;

    const sql = "UPDATE tareas SET titulo = ?,contenido = ?,fecha_culminacion = ? WHERE id_tarea = ?";
    db.query(sql,[titulo,contenido,fechaCulminacion,id],(err) =>{
        if (err) return res.json({message:"Error al actualizar las tareas "});
        res.json({message: "tareas actualizadas"})
    });
});
// eliminar las tareas
app.delete("/api/tareas/:id",(req,res) =>{
    const {id} = req.params;
    db.query("DELETE FROM tareas WHERE id_tarea = ?",[id],(err) =>{
        res.json({message: "Tarea eliminada"})
    });
});
app.listen(PORT,() =>{
    console.log(`Servidor en http://localhost:${PORT}`)
});


