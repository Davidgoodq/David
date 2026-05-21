import UsuarioItem from './UsuarioItem'; // Recuerda crear este componente hijo

export default function UsuarioList({ usuarios, onEdit, onDelete }) {
  if (!usuarios.length) {
    return <p style={{ textAlign: 'center', padding: '24px' }}>No hay usuarios registrados.</p>;
  }

  return (
    <div style={styles.list}>
      {usuarios.map((u) => (
        <UsuarioItem 
          key={u.id_usuario} 
          usuario={u} 
          onEdit={onEdit} 
          onDelete={onDelete} 
        />
      ))}
    </div>
  );
}

const styles = {
  list: {
    border: '1px solid var(--border)',
    borderRadius: '8px',
    overflow: 'hidden',
  },
};