import React, { Component } from 'react';
import ProductoItem from './ProductoItem';

class ListaProductos extends Component {
  constructor(props) {
    super(props);
    this.state = {
      productos: [
        { id: 1, nombre: 'Teclado Mecánico', descripcion: 'Switch rojo RGB', precio: 45000 },
        { id: 2, nombre: 'Mouse Gamer', descripcion: '16000 DPI inalámbrico', precio: 32000 },
        { id: 3, nombre: 'Monitor 24"', descripcion: 'Full HD 144Hz IPS', precio: 159000 }
      ],
      carrito: []
    };
  }

  // Callback que recibe el producto desde el componente hijo
  agregarAlCarrito = (producto) => {
    this.setState((prevState) => ({
      carrito: [...prevState.carrito, producto]
    }));
  };

  // Método para vaciar el carrito
  vaciarCarrito = () => {
    this.setState({ carrito: [] });
  };

  render() {
    const total = this.state.carrito.reduce((acc, item) => acc + item.precio, 0);

    return (
      <div className="container mt-4">
        <h2 className="mb-3">Ejercicio 1: Catálogo de Productos</h2>

        {/* Listado de productos usando map() */}
        <div className="row">
          {this.state.productos.map((prod) => (
            <ProductoItem
              key={prod.id}
              producto={prod}
              onAgregar={this.agregarAlCarrito}
            />
          ))}
        </div>

        {/* Resumen del carrito */}
        <div className="card mt-4 border-success">
          <div className="card-header bg-success text-white d-flex justify-content-between align-items-center">
            <span>Carrito de Compras ({this.state.carrito.length} ítems)</span>
            <button className="btn btn-sm btn-light" onClick={this.vaciarCarrito}>
              Vaciar
            </button>
          </div>
          <div className="card-body">
            {this.state.carrito.length === 0 ? (
              <p className="text-muted mb-0">El carrito está vacío.</p>
            ) : (
              <>
                <ul className="list-group mb-3">
                  {this.state.carrito.map((item, index) => (
                    <li key={index} className="list-group-item d-flex justify-content-between">
                      <span>{item.nombre}</span>
                      <strong>${item.precio.toLocaleString('es-CL')}</strong>
                    </li>
                  ))}
                </ul>
                <h5 className="text-end">Total: ${total.toLocaleString('es-CL')}</h5>
              </>
            )}
          </div>
        </div>
      </div>
    );
  }
}

export default ListaProductos;