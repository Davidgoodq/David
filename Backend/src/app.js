const express = require('express');
const app = express();
const cors = require('cors');
app.use(express.json());
app.use(cors({
  origin: 'http://localhost:5174'
}));
// Las rutas NO cambian — solo cambió el modelo
const productosRouter = require('./routes/productos.routes');
app.use('/api/productos', productosRouter);

const usuariosRouter = require('./routes/usuarios.routes');
app.use('/api/usuarios', usuariosRouter);

module.exports = app;