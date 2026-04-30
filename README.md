To-Do List & Goals Backend (Node.js + Express)

Este proyecto es una aplicación backend diseñada para llevar el control de **Tareas y Metas personales**. Permite gestionar actividades pendientes y objetivos a largo plazo, asignándoles una fecha límite.

Desarrollado para la **Actividad Unidad III** de la Universidad Galileo.

Requisitos
- "Node.js": Versión LTS instalada.
- "Framework": Express.js.
- "Persistencia": Los datos se almacenan en arreglos (memoria volatil). Si el servidor se detiene, los datos se reinician.

Instalación y Ejecución

1. Clonar este repositorio o descargar los archivos.
2. Abrir una terminal en la carpeta raíz del proyecto.
3. Instalar las dependencias de Node:

 npm install

Iniciar el servidor:
npm start

El servidor estará disponible en: http://localhost:3000

Seguridad (Middleware)
La aplicación cuenta con un Middleware de autorización. Para que las peticiones sean aceptadas, se debe incluir en el Header el siguiente parámetro:

Key: Authorization

Value: 123456

Si no se incluye este parámetro o es incorrecto, el servidor responderá con un error de autorización.

Endpoints de la API

Tareas (Tasks)

Método	Endpoint	Descripción
GET	/tasks/getTasks	Obtiene el listado de tareas actuales.
POST	/tasks/addTask	Agrega una tarea (Requiere name, description, dueDate).
DELETE	/tasks/removeTask/:id	Elimina una tarea por su ID.

Metas (Goals)

Método	Endpoint	Descripción
GET	/goals/getGoals	Obtiene el listado de tareas actuales.
POST	/goals/addGoals	Agrega una tarea (Requiere name, description, dueDate).
DELETE	/goals/removeGoals/:id	Elimina una tarea por su ID.

Ejemplo de Body (JSON) para POST
Para crear una tarea o meta, usa el siguiente formato en Postman:

{
    "name": "Estudiar para el examen",
    "description": "Repasar los conceptos de Node y Express",
    "dueDate": "2026-05-15"
}

Autor:
Javier Eduardo Lara García Desarrollo de Software - Universidad Galileo
