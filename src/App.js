import React from 'react';
import { HashRouter as Router, Routes, Route, Link } from 'react-router-dom';
import ListaProductos from './components/ListaProductos';
import FormularioContacto from './components/FormularioContacto';
import AuthPanel from './components/AuthPanel';

function App() {
  return (
    <Router>
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-3">
        <span className="navbar-brand">Examen React</span>
        <div className="navbar-nav">
          <Link className="nav-link" to="/">Ejercicio 1 (Carrito)</Link>
          <Link className="nav-link" to="/formulario">Ejercicio 2 y 3 (Formulario)</Link>
          <Link className="nav-link" to="/auth">Ejercicio 3 (Auth)</Link>
        </div>
      </nav>

      <div className="pb-5">
        <Routes>
          <Route path="/" element={<ListaProductos />} />
          <Route path="/formulario" element={<FormularioContacto />} />
          <Route path="/auth" element={<AuthPanel />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;