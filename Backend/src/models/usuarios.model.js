const pool = require('../config/db');

const getAll = async () => {
  const [rows] = await pool.query(
    'SELECT id_usuario, nombre, apellido, email, telefono, rol, activo, fecha_registro FROM usuario ORDER BY id_usuario DESC'
  );
  return rows;
};

const getById = async (id) => {
  const [rows] = await pool.query(
    'SELECT id_usuario, nombre, apellido, email, telefono, rol, activo, fecha_registro FROM usuario WHERE id_usuario = ?', 
    [id]
  );
  return rows[0];
};

const create = async ({ nombre, apellido, email, telefono, contrasena_hash, rol }) => {
  const [result] = await pool.query(
    `INSERT INTO usuario (nombre, apellido, email, telefono, contrasena_hash, rol, activo) 
     VALUES (?, ?, ?, ?, ?, ?, 1)`,
    [nombre, apellido, email, telefono, contrasena_hash, rol ?? 'cliente']
  );
  return { id_usuario: result.insertId, nombre, apellido, email, telefono, rol: rol ?? 'cliente' };
};

const update = async (id, { nombre, apellido, email, telefono, contrasena_hash, rol, activo }) => {
  const [result] = await pool.query(
    `UPDATE usuario
     SET nombre          = COALESCE(?, nombre),
         apellido        = COALESCE(?, apellido),
         email           = COALESCE(?, email),
         telefono        = COALESCE(?, telefono),
         contrasena_hash = COALESCE(?, contrasena_hash),
         rol             = COALESCE(?, rol),
         activo          = COALESCE(?, activo)
     WHERE id_usuario = ?`,
    [nombre, apellido, email, telefono, contrasena_hash, rol, activo, id]
  );
  return result.affectedRows; 
};

const remove = async (id) => {
  const [result] = await pool.query(
    'DELETE FROM usuario WHERE id_usuario = ?', 
    [id]
  );
  return result.affectedRows; 
};

module.exports = { getAll, getById, create, update, remove };