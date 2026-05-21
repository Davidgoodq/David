import { useState, useEffect, useCallback } from 'react';
import {
  getUsuarios,
  createUsuario,
  updateUsuario,
  deleteUsuario,
} from '../services/usuarios.service';

// Importaciones corregidas apuntando a tu subcarpeta 'Usuarios'
import UsuarioList from '../components/Usuarios/UsuarioList';
import UsuarioForm from '../components/Usuarios/UsuarioForm';

export default function UsuariosPage() {
  const [usuarios, setUsuarios] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [editingUsuario, setEditingUsuario] = useState(null);
  const [showForm, setShowForm] = useState(false);

  // Cargar usuarios desde el backend
  const fetchUsuarios = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getUsuarios();
      setUsuarios(data);
    } catch (err) {
      setError('Error al cargar los usuarios de la base de datos.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchUsuarios();
  }, [fetchUsuarios]);

  // Crear o actualizar un usuario
  const handleSave = async (formData) => {
    try {
      if (editingUsuario) {

        await updateUsuario(editingUsuario.id_usuario, formData);
      } else {
        await createUsuario(formData);
      }
      setEditingUsuario(null);
      setShowForm(false);
      fetchUsuarios();
    } catch (err) {
      alert('Error al guardar el usuario. Revisa los datos.');
      console.error(err);
    }
  };

  const handleEdit = (usuario) => {
    setEditingUsuario(usuario);
    setShowForm(true);
  };

  // Eliminar un usuario de la base de datos
  const handleDelete = async (id_usuario) => {
    if (window.confirm('¿Estás seguro de que deseas eliminar este usuario?')) {
      try {
        await deleteUsuario(id_usuario);
        fetchUsuarios(); 
      } catch (err) {
        alert('No se pudo eliminar el usuario.');
        console.error(err);
      }
    }
  };

  // Cancelar la acción del formulario
  const handleCancel = () => {
    setEditingUsuario(null);
    setShowForm(false);
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h2>Gestión de Usuarios</h2>
        {!showForm && (
          <button style={styles.btnNew} onClick={() => setShowForm(true)}>
            + Nuevo Usuario
          </button>
        )}
      </div>

      {error && <p style={styles.error}>{error}</p>}

      {showForm ? (
        <UsuarioForm
          usuario={editingUsuario}
          onSave={handleSave}
          onCancel={handleCancel}
        />
      ) : loading ? (
        <p style={{ textAlign: 'center' }}>Cargando usuarios...</p>
      ) : (
        <UsuarioList
          usuarios={usuarios}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      )}
    </div>
  );
}

// Estilos limpios y consistentes con el diseño de tu app
const styles = {
  container: {
    maxWidth: '800px',
    margin: '0 auto',
    padding: '24px 16px',
    textAlign: 'center',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '24px',
  },
  btnNew: {
    padding: '8px 16px',
    background: 'var(--accent)',
    color: '#fff',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontWeight: 'bold',
  },
  error: {
    color: '#ff4d4f',
    background: '#ff4d4f11',
    padding: '10px',
    borderRadius: '4px',
    marginBottom: '16px',
  },
};