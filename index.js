const express = require('express');
const app = express();
const port = 3030;

const {logRequest} = require('./middleware');

const rutasUsuarios = require('./pages/usuarios');
const rutasProductos = require('./pages/productos');

app.use(logRequest);

app.use('/usuarios', rutasUsuarios);
app.use('/productos', rutasProductos);


app.get('/', (req, res) => {
    res.send('¡Servidor funcionando! Prueba con /usuarios o /productos');
});

app.listen(port, () => {
    console.log(`Servidor corriendo en http://localhost:${port}`);
});