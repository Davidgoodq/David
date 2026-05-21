import { useState, useEffect } from 'react';

export default function UsuarioForm({ usuario, onSave, onCancel }) {
  const [form, setForm] = useState({
    nombre: '',
    apellido: '',
    email: '',
    telefono: '',
    contrasena: '',
    rol: 'cliente',
    activo: '1'
  });
  const [error, setError] = useState('');

  useEffect(() => {
    if (usuario) {
      setForm({
        nombre: usuario.nombre || '',
        apellido: usuario.apellido || '',
        email: usuario.email || '',
        telefono: usuario.telefono || '',
        contrasena: '', 
        rol: usuario.rol || 'cliente',
        activo: usuario.activo !== undefined ? String(usuario.activo) : '1'
      });
    } else {
      setForm({
        nombre: '',
        apellido: '',
        email: '',
        telefono: '',
        contrasena: '',
        rol: 'cliente',
        activo: '1'
      });
    }
    setError('');
  }, [usuario]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validar campos obligatorios
    if (!form.nombre.trim() || !form.apellido.trim() || !form.email.trim()) {
      setError('Nombre, apellido y correo electrónico son obligatorios');
      return;
    }

    if (!usuario && !form.contrasena) {
      setError('La contraseña es obligatoria para nuevos usuarios');
      return;
    }

    const payload = {
      nombre: form.nombre.trim(),
      apellido: form.apellido.trim(),
      email: form.email.trim(),
      telefono: form.telefono.trim(),
      rol: form.rol,
      activo: parseInt(form.activo, 10)
    };

    if (form.contrasena) {
      payload.contrasena = form.contrasena;
    }

    onSave(payload);
  };

  return (
    <form onSubmit={handleSubmit} style={styles.form}>
      <h3 style={styles.title}>{usuario ? 'Editar Usuario' : 'Nuevo Usuario'}</h3>

      {error && <p style={styles.error}>{error}</p>}

      <div style={styles.field}>
        <label style={styles.label}>Nombre</label>
        <input
          style={styles.input}
          name="nombre"
          value={form.nombre}
          onChange={handleChange}
          placeholder="Nombre del usuario"
        />
      </div>

      <div style={styles.field}>
        <label style={styles.label}>Apellido</label>
        <input
          style={styles.input}
          name="apellido"
          value={form.apellido}
          onChange={handleChange}
          placeholder="Apellido del usuario"
        />
      </div>

      <div style={styles.field}>
        <label style={styles.label}>Correo Electrónico</label>
        <input
          style={styles.input}
          name="email"
          type="email"
          value={form.email}
          onChange={handleChange}
          placeholder="ejemplo@correo.com"
        />
      </div>

      <div style={styles.field}>
        <label style={styles.label}>Teléfono</label>
        <input
          style={styles.input}
          name="telefono"
          value={form.telefono}
          onChange={handleChange}
          placeholder="Número de teléfono"
        />
      </div>

      <div style={styles.field}>
        <label style={styles.label}>
          Contraseña {usuario && <span style={styles.optional}>(Dejar en blanco para no cambiar)</span>}
        </label>
        <input
          style={styles.input}
          name="contrasena"
          type="password"
          value={form.contrasena}
          onChange={handleChange}
          placeholder="••••••••"
        />
      </div>

      <div style={styles.field}>
        <label style={styles.label}>Rol</label>
        <select style={styles.select} name="rol" value={form.rol} onChange={handleChange}>
          <option value="cliente">Cliente</option>
          <option value="administrador">Administrador</option>
          <option value="trabajador">Trabajador</option>
        </select>
      </div>

      {usuario && (
        <div style={styles.field}>
          <label style={styles.label}>Estado</label>
          <select style={styles.select} name="activo" value={form.activo} onChange={handleChange}>
            <option value="1">Activo</option>
            <option value="0">Inactivo</option>
          </select>
        </div>
      )}

      <div style={styles.buttons}>
        <button type="submit" style={styles.btnSave}>
          {usuario ? 'Actualizar' : 'Crear'}
        </button>
        <button type="button" style={styles.btnCancel} onClick={onCancel}>
          Cancelar
        </button>
      </div>
    </form>
  );
}

const styles = {
  form: {
    maxWidth: '400px',
    margin: '0 auto 24px',
    padding: '20px',
    border: '1px solid var(--border)',
    borderRadius: '8px',
    background: 'var(--code-bg)',
  },
  title: { margin: '0 0 16px', fontSize: '18px' },
  error: { color: '#ff4d4f', fontSize: '14px', marginBottom: '12px' },
  field: { marginBottom: '12px', textAlign: 'left' },
  label: { display: 'block', fontSize: '14px', marginBottom: '4px', fontWeight: 'bold' },
  optional: { fontWeight: 'normal', fontSize: '12px', color: 'var(--text)', opacity: 0.7 },
  input: {
    width: '100%',
    padding: '8px 10px',
    fontSize: '14px',
    border: '1px solid var(--border)',
    borderRadius: '4px',
    background: 'var(--bg)',
    color: 'var(--text)',
    boxSizing: 'border-box',
  },
  select: {
    width: '100%',
    padding: '8px 10px',
    fontSize: '14px',
    border: '1px solid var(--border)',
    borderRadius: '4px',
    background: 'var(--bg)',
    color: 'var(--text)',
    boxSizing: 'border-box',
    cursor: 'pointer'
  },
  buttons: { display: 'flex', gap: '8px', marginTop: '16px' },
  btnSave: {
    flex: 1,
    padding: '8px',
    background: 'var(--accent)',
    color: '#fff',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontWeight: 'bold',
  },
  btnCancel: {
    flex: 1,
    padding: '8px',
    background: 'transparent',
    color: 'var(--text)',
    border: '1px solid var(--border)',
    borderRadius: '4px',
    cursor: 'pointer',
  },
};