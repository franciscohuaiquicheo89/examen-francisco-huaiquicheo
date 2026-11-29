import React, { Component } from 'react';
import SimpleReactValidator from 'simple-react-validator';
import { collection, addDoc } from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { db, storage } from '../firebaseConfig';

class FormularioContacto extends Component {
  constructor(props) {
    super(props);
    this.state = {
      nombre: '',
      email: '',
      mensaje: '',
      archivo: null,
      enviando: false,
      exito: ''
    };

    // Inicialización del validador con mensajes en español
    this.validator = new SimpleReactValidator({
      messages: {
        required: 'Este campo es obligatorio.',
        email: 'Ingresa un correo electrónico válido.',
        min: 'Debe tener al menos :min caracteres.'
      }
    });
  }

  handleChange = (e) => {
    this.setState({ [e.target.name]: e.target.value });
  };

  handleFileChange = (e) => {
    if (e.target.files[0]) {
      this.setState({ archivo: e.target.files[0] });
    }
  };

  handleSubmit = async (e) => {
    e.preventDefault();

    if (this.validator.allValid()) {
      this.setState({ enviando: true, exito: '' });
      try {
        let archivoUrl = '';

        // 1. Subir archivo a Firebase Storage (Ejercicio 3)
        if (this.state.archivo) {
          const storageRef = ref(storage, `archivos/${Date.now()}_${this.state.archivo.name}`);
          await uploadBytes(storageRef, this.state.archivo);
          archivoUrl = await getDownloadURL(storageRef);
        }

        // 2. Guardar datos en Firestore Database (Ejercicio 2)
        await addDoc(collection(db, 'formularios'), {
          nombre: this.state.nombre,
          email: this.state.email,
          mensaje: this.state.mensaje,
          archivoUrl: archivoUrl,
          fecha: new Date()
        });

        this.setState({
          nombre: '',
          email: '',
          mensaje: '',
          archivo: null,
          enviando: false,
          exito: '¡Datos y archivo guardados correctamente en Firebase!'
        });
        this.validator.hideMessages();
      } catch (error) {
        console.error('Error al guardar:', error);
        this.setState({ enviando: false });
        alert('Ocurrió un error al conectar con Firebase. Revisa tus credenciales y reglas.');
      }
    } else {
      this.validator.showMessages();
      this.forceUpdate();
    }
  };

  render() {
    return (
      <div className="container mt-4">
        <div className="card shadow-sm">
          <div className="card-header bg-primary text-white">
            <h4 className="mb-0">Ejercicio 2 y 3: Formulario (Firestore + Storage)</h4>
          </div>
          <div className="card-body">
            {this.state.exito && <div className="alert alert-success">{this.state.exito}</div>}

            <form onSubmit={this.handleSubmit}>
              <div className="mb-3">
                <label className="form-label">Nombre Completo</label>
                <input
                  type="text"
                  name="nombre"
                  className="form-control"
                  value={this.state.nombre}
                  onChange={this.handleChange}
                />
                <div className="text-danger small">
                  {this.validator.message('nombre', this.state.nombre, 'required|min:3')}
                </div>
              </div>

              <div className="mb-3">
                <label className="form-label">Correo Electrónico</label>
                <input
                  type="email"
                  name="email"
                  className="form-control"
                  value={this.state.email}
                  onChange={this.handleChange}
                />
                <div className="text-danger small">
                  {this.validator.message('email', this.state.email, 'required|email')}
                </div>
              </div>

              <div className="mb-3">
                <label className="form-label">Mensaje</label>
                <textarea
                  name="mensaje"
                  className="form-control"
                  rows="3"
                  value={this.state.mensaje}
                  onChange={this.handleChange}
                />
                <div className="text-danger small">
                  {this.validator.message('mensaje', this.state.mensaje, 'required|min:10')}
                </div>
              </div>

              <div className="mb-3">
                <label className="form-label">Adjuntar Imagen o Archivo (Firebase Storage)</label>
                <input
                  type="file"
                  className="form-control"
                  onChange={this.handleFileChange}
                />
              </div>

              <button type="submit" className="btn btn-success" disabled={this.state.enviando}>
                {this.state.enviando ? 'Guardando...' : 'Enviar a Firebase'}
              </button>
            </form>
          </div>
        </div>
      </div>
    );
  }
}

export default FormularioContacto;