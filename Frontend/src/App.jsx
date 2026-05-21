import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import ProductosPage from './pages/ProductosPage';
import UsuariosPage from './pages/UsuariosPage'; 

function App() {
  return (
    <Router>
      <div>
        {/* Barra de navegación limpia con estilos inline para evitar errores de referencia */}
        <nav style={{
          display: 'flex',
          gap: '20px',
          padding: '16px 24px',
          background: '#f8f9fa',
          borderBottom: '1px solid #e9ecef',
          marginBottom: '20px'
        }}>
          <Link to="/productos" style={{ textDecoration: 'none', color: '#007bff', fontWeight: 'bold' }}>
            📦 Productos
          </Link>
          <Link to="/usuarios" style={{ textDecoration: 'none', color: '#007bff', fontWeight: 'bold' }}>
            👥 Usuarios
          </Link>
        </nav>

        <Routes>
          {/* Rutas de la aplicación */}
          <Route path="/" element={<ProductosPage />} />
          <Route path="/productos" element={<ProductosPage />} />
          <Route path="/usuarios" element={<UsuariosPage />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;