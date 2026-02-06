const express = require('express');
const router = express.Router();

const {validateUserId} = require('../middleware');

router.get('/', (req, res) => {
    res.status(200).json([
        {id: 1, nombre: "Juan"},
        {id: 2, nombre: "María"}
    ]);
});



router.get('/:id', (req, res) => {
    res.send(`Detalles del usuario con ID: ${req.params.id}`);
});

module.exports = router;