const UsuarioModel = require('../models/usuarios.model');
const bcrypt = require('bcrypt');


const getAll = async (req, res) => {
  try {
    const data = await UsuarioModel.getAll();
    res.json({ ok: true, data });
  } catch (err) {
    res.status(500).json({ ok: false, msg: err.message });
  }
};

const getById = async (req, res) => {
  try {
    const data = await UsuarioModel.getById(req.params.id);
    if (!data) return res.status(404).json({ ok: false, msg: 'Usuario no encontrado' });
    res.json({ ok: true, data });
  } catch (err) {
    res.status(500).json({ ok: false, msg: err.message });
  }
};

const register = async (req, res) => {
  try {
    const { nombre, apellido, email, telefono, contrasena, rol } = req.body;
    if (!nombre || !apellido || !email || !contrasena) {
      return res.status(400).json({ ok: false, msg: 'nombre, apellido, email y contrasena requeridos' });
    }
    const salt = await bcrypt.genSalt(10);
    const contrasena_hash = await bcrypt.hash(contrasena, salt);

    const data = await UsuarioModel.create({ 
      nombre, 
      apellido, 
      email, 
      telefono, 
      contrasena_hash, 
      rol 
    });

    res.status(201).json({ ok: true, data });
  } catch (err) {
    if (err.code === 'ER_DUP_ENTRY') {
      return res.status(400).json({ ok: false, msg: 'El correo electrónico ya está registrado' });
    }
    res.status(500).json({ ok: false, msg: err.message });
  }
};

const update = async (req, res) => {
  try {
    const { nombre, apellido, email, telefono, contrasena, rol, activo } = req.body;
    let contrasena_hash = null;

    if (contrasena && contrasena.trim() !== "") {
      const salt = await bcrypt.genSalt(10);
      contrasena_hash = await bcrypt.hash(contrasena, salt);
    }

    const affected = await UsuarioModel.update(req.params.id, { 
      nombre, 
      apellido, 
      email, 
      telefono, 
      contrasena_hash, 
      rol, 
      activo 
    });

    if (affected === 0) return res.status(404).json({ ok: false, msg: 'Usuario no encontrado' });

    const data = await UsuarioModel.getById(req.params.id);
    res.json({ ok: true, data });
  } catch (err) {
    if (err.code === 'ER_DUP_ENTRY') {
      return res.status(400).json({ ok: false, msg: 'El correo ya está en uso por otro usuario' });
    }
    res.status(500).json({ ok: false, msg: err.message });
  }
};

const remove = async (req, res) => {
  try {
    const affected = await UsuarioModel.remove(req.params.id);

    if (affected === 0) {
      return res.status(404).json({ ok: false, msg: 'Usuario no encontrado' });
    }

    return res.json({ ok: true, msg: 'Usuario eliminado' });
  } catch (err) {
    return res.status(500).json({ ok: false, msg: err.message });
  }
};
module.exports = { getAll, getById, register, update, remove };