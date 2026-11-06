import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import Home from './pages/Home/Home';
import Servicios from './pages/Servicios/Servicios';
import Tienda from './pages/Tienda/Tienda';
import Auth from './pages/Auth/Auth';

function App() {
  return (
    <Router>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/servicios" element={<Servicios />} />
          <Route path="/tienda" element={<Tienda />} />
          <Route path="/auth" element={<Auth />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
