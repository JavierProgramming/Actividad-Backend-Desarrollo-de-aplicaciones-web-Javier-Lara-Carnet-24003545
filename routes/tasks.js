var express = require('express');
var router = express.Router();
const mongoose = require('mongoose');


const taskInit = mongoose.models.tasks || mongoose.model('tasks', {
    name: String,
    description: String,
    dueDate: String
}, 'tasks');


router.get('/getTasks', function(req, res, next) {
    taskInit.find()
        .then((tasks) => {
            res.status(200).json(tasks);
        })
        .catch((err) => res.status(500).json({ error: "Error al buscar", detalle: err }));
});


router.post('/addTask', function(req, res, next) {
    if (req.body && req.body.name && req.body.description && req.body.dueDate) {
        const task = new taskInit({
            name: req.body.name,
            description: req.body.description,
            dueDate: req.body.dueDate
        });
        
        task.save()
            .then((savedTask) => {
                res.status(200).json(savedTask);
            })
            .catch((err) => {
                console.error(err);
                res.status(500).json({ error: "Error al guardar", detalle: err });
            });
    } else {
        res.status(400).json({ error: "Faltan parámetros: nombre, descripción o fecha" });
    }
});


router.delete('/removeTask/:id', function(req, res, next) {
    if (req.params && req.params.id) {
        taskInit.findByIdAndDelete(req.params.id)
            .then((result) => {
                if(result) {
                    res.status(200).json({ message: "Tarea eliminada con éxito" });
                } else {
                    res.status(404).json({ message: "No se encontró la tarea" });
                }
            })
            .catch((err) => res.status(500).json(err));
    } else {
        res.status(400).json({ error: "ID no proporcionado" });
    }
});

module.exports = router;