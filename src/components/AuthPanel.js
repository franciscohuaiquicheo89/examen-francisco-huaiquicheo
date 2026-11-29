import React, { useState, useEffect } from 'react';
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged
} from 'firebase/auth';
import { auth } from '../firebaseConfig';

const AuthPanel = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [usuario, setUsuario] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => setUsuario(user));
    return () => unsubscribe();
  }, []);

  const registrar = async () => {
    setError('');
    try {
      await createUserWithEmailAndPassword(auth, email, password);
    } catch (err) {
      setError(err.message);
    }
  };

  const iniciarSesion = async () => {
    setError('');
    try {
      await signInWithEmailAndPassword(auth, email, password);
    } catch (err) {
      setError('Credenciales inválidas.');
    }
  };

  const cerrarSesion = async () => {
    await signOut(auth);
  };

  return (
    <div className="container mt-4">
      <div className="card shadow-sm">
        <div className="card-header bg-dark text-white">
          <h4 className="mb-0">Ejercicio 3: Firebase Authentication</h4>
        </div>
        <div className="card-body">
          {usuario ? (
            <div className="d-flex justify-content-between align-items-center">
              <span>Sesión activa: <strong>{usuario.email}</strong></span>
              <button className="btn btn-outline-danger" onClick={cerrarSesion}>
                Cerrar Sesión
              </button>
            </div>
          ) : (
            <div>
              {error && <div className="alert alert-danger">{error}</div>}
              <div className="row g-2">
                <div className="col-md-5">
                  <input
                    type="email"
                    className="form-control"
                    placeholder="Correo electrónico"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
                <div className="col-md-4">
                  <input
                    type="password"
                    className="form-control"
                    placeholder="Contraseña (mín. 6 caracteres)"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </div>
                <div className="col-md-3 d-flex gap-2">
                  <button className="btn btn-primary w-50" onClick={iniciarSesion}>Ingresar</button>
                  <button className="btn btn-secondary w-50" onClick={registrar}>Registrar</button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AuthPanel;