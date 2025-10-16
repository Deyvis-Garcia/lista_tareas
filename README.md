# ✅ To-Do List con Registro de Usuarios (Node.js + MySQL)

Este proyecto es una aplicación web tipo **To-Do List** donde cada usuario puede:

- Registrarse e iniciar sesión.
- Crear, editar y eliminar sus propias tareas.
- Cada usuario tiene sus propias tareas privadas.
- Múltiples usuarios pueden usar la plataforma simultáneamente.

---

## 🧰 Tecnologías utilizadas

| Tecnología | Uso |
|------------|-----|
| HTML / CSS / JavaScript | Frontend (interfaz del usuario) |
| Node.js + Express | Backend (servidor) |
| MySQL (XAMPP) | Base de datos |
| express-session | Manejo de sesiones de usuario |
| cors | Permite peticiones entre dominios |

---

## 📁 Estructura del proyecto
```bash
├── public/              # Archivos estáticos
│   ├── css/             # Estilos CSS
│   ├── html/            # Páginas HTML
│   ├── js/              # Scripts frontend
│   └── imagenes/        # Imágenes del sitio
│
├── database/
│   └── blog_personal.sql  # Script para crear la base de datos en MySQL
│
├── .gitignore
├── package.json
├── package-lock.json
└── server.js            # Archivo principal del servidor
```


---

## 🚀 Cómo inicializar el proyecto en Visual Studio Code

1. **Abrir VS Code**  
2. **Abrir la carpeta del proyecto**: `File → Open Folder...`  
3. **Abrir la terminal integrada**: `CTRL + \``ñ`Terminal → New Terminal`  
4. **Inicializar Node.js** (si no existe `package.json`):
5. **Posicionate en el el archivo server y escribe este comando en la terminal**: (node server.js)

## Instalar dependencias necesarias:
1. **npm init -y**: comando que crea el package.json
2. **npm install express mysql2 cors express-session**: recuerda antes intalar node.js en tu maquina


## 👤 Autor

**Deyvis Eliezer García Ruiz**  
📧 deyvisgarciaruiz@hotmail.com  
📌 San Juan de Miraflores, Lima – Perú
