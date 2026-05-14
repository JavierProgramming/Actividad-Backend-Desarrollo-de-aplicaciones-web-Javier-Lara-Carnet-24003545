var express = require('express');
var router = express.Router();
const mongoose = require('mongoose');


const goalSchema = mongoose.models.goals || mongoose.model('goals', {
    name: String,
    description: String,
    dueDate: String
}, 'goals');


router.get('/getGoals', function(req, res, next) {
    goalSchema.find()
        .then((goals) => {
            res.status(200).json(goals);
        })
        .catch((err) => res.status(500).json({ error: "Error al buscar metas", detalle: err }));
});


router.post('/addGoal', function(req, res, next) {
    if (req.body && req.body.name && req.body.description && req.body.dueDate) {
        const newGoal = new goalSchema({
            name: req.body.name,
            description: req.body.description,
            dueDate: req.body.dueDate
        });
        
        newGoal.save()
            .then((savedGoal) => {
                res.status(200).json(savedGoal);
            })
            .catch((err) => {
                res.status(500).json({ error: "Error al guardar la meta", detalle: err });
            });
    } else {
        res.status(400).json({ error: "Faltan parámetros: nombre, descripción o fecha" });
    }
});


router.delete('/removeGoal/:id', function(req, res, next) {
    if (req.params && req.params.id) {
        goalSchema.findByIdAndDelete(req.params.id)
            .then((result) => {
                if (result) {
                    res.status(200).json({ message: "Meta eliminada con éxito" });
                } else {
                    res.status(404).json({ message: "No se encontró la meta con ese ID" });
                }
            })
            .catch((err) => res.status(500).json(err));
    } else {
        res.status(400).json({ error: "ID no proporcionado" });
    }
});

module.exports = router;