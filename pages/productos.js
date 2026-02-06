const express = require('express');
const router = express.Router();

// Crear producto con validación
router.get('/nuevo/:id', (req, res) => {

    const { id } = req.params;

    if (id.length <= 3) {
        return res.status(400).json({
            error: "El ID del producto debe tener más de 3 caracteres"
        });
    }

    res.status(201).json({
        mensaje: "Producto creado exitosamente",
        idProducto: id,
        timeStamp: new Date()
    });
});

// Listar productos
router.get('/', (req, res) => {
    res.status(200).json([
        { id: 1, nombre: "Laptop", precio: 15000, cantidad: 5 },
        { id: 2, nombre: "Mouse", precio: 250, cantidad: 20 },
        { id: 3, nombre: "Teclado", precio: 800, cantidad: 10 }
    ]);
});

// Producto por ID
router.get('/:id', (req, res) => {
    res.send(`Producto consultado con ID: ${req.params.id}`);
});

module.exports = router;
