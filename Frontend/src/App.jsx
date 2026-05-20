import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import ProductosPage from './pages/ProductosPage';

function App() {
  return (
    <Router>
      <div>
        <Routes>
          <Route path="/" element={<ProductosPage />} />
          <Route path="/productos" element={<ProductosPage />} />
          
        </Routes>
      </div>
    </Router>
  );
}

export default App;
