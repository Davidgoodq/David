export default function UsuarioItem({ usuario, onEdit, onDelete }) {
  return (
    <div style={styles.item}>
      <div style={styles.info}>
        <h3 style={styles.nombre}>
          {usuario.nombre} {usuario.apellido}
        </h3>
        <p style={styles.email}>{usuario.email}</p>
        <p style={styles.detalles}>
          Tel: {usuario.telefono || 'N/A'} | Rol: <span style={styles.rolBadge}>{usuario.rol}</span>
        </p>
      </div>
      <div style={styles.actions}>
        <button style={styles.btnEdit} onClick={() => onEdit(usuario)}>
          Editar
        </button>
        <button style={styles.btnDelete} onClick={() => onDelete(usuario.id_usuario)}>
          Eliminar
        </button>
      </div>
    </div>
  );
}

const styles = {
  item: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '12px 16px',
    borderBottom: '1px solid var(--border)',
  },
  info: { textAlign: 'left' },
  nombre: { margin: '0 0 4px', fontSize: '16px' },
  email: { margin: '0 0 2px', color: 'var(--accent)', fontWeight: 'bold', fontSize: '14px' },
  detalles: { margin: 0, fontSize: '13px', color: 'var(--text)' },
  rolBadge: { textTransform: 'capitalize', fontWeight: '600' },
  actions: { display: 'flex', gap: '8px' },
  btnEdit: {
    padding: '6px 12px',
    background: 'var(--accent-bg)',
    color: 'var(--accent)',
    border: '1px solid var(--accent-border)',
    borderRadius: '4px',
    cursor: 'pointer',
  },
  btnDelete: {
    padding: '6px 12px',
    background: '#ff4d4f22',
    color: '#ff4d4f',
    border: '1px solid #ff4d4f66',
    borderRadius: '4px',
    cursor: 'pointer',
  },
};