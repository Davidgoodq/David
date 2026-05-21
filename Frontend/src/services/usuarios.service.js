import api from '../api/axiosConfig';


export const getUsuarios = async () => {
  const res = await api.get('/usuarios');
  return res.data.data;
};

export const getUsuarioById = async (id) => {
  const res = await api.get(`/usuarios/${id}`);
  return res.data.data;
};

export const createUsuario = async (usuario) => {

  const res = await api.post('/usuarios/registro', usuario);
  return res.data.data;
};

export const updateUsuario = async (id, usuario) => {
  const res = await api.put(`/usuarios/${id}`, usuario);
  return res.data.data;
};

export const deleteUsuario = async (id, usuario) => {
  const res = await api.delete(`/usuarios/${id}`, usuario);
  return res.data.data;
};