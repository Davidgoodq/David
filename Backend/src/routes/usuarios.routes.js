const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/usuarios.controller');

router.get('/', ctrl.getAll);            // GET    /api/usuarios
router.post('/registro', ctrl.register);  // POST   /api/usuarios/registro
router.put('/:id', ctrl.update);         // PUT    /api/usuarios/1
router.delete('/:id', ctrl.remove);      // DELETE /api/usuarios/1

module.exports = router;