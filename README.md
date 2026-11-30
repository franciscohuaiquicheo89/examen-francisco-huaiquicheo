# Examen - Programación de Componentes

**Estudiante:** Francisco Huaiquicheo  
**Asignatura:** Programación de Componentes  
**Institución:** Instituto Profesional IPLACEX  

---

## Descripción del Proyecto
Aplicación web desarrollada con **React** que integra servicios en la nube con **Firebase**, estilos con **Bootstrap** y empaquetado móvil con **Apache Cordova**, cumpliendo con los tres ejercicios solicitados en el examen:

* **Ejercicio 1 (Catálogo y Carrito de Compras):**
  * Componente padre (`ListaProductos`) y componente hijo (`ProductoItem`).
  * Listado dinámico de productos mediante `map()`.
  * Comunicación padre-hijo (`props`) e hijo-padre (`callbacks`).
  * Actualización del carrito de compras utilizando `state` y `this.setState({})`.
* **Ejercicio 2 (Formulario y Base de Datos):**
  * Formulario en React con validaciones configuradas mediante `simple-react-validator`.
  * Conexión a Firebase y almacenamiento de registros en **Firestore Database**.
* **Ejercicio 3 (Estilos, Cloud y Despliegue Móvil):**
  * Interfaz y componentes estilizados con **Bootstrap**.
  * Registro e inicio de sesión con **Firebase Authentication**.
  * Subida de archivos/imágenes a **Firebase Storage**.
  * Exportación del proyecto a **APK** firmado utilizando Android Studio, Gradle y Cordova.

---

## Tecnologías Utilizadas
* React (`create-react-app`)
* React Router DOM (`HashRouter`)
* Bootstrap 5
* Simple React Validator
* Firebase (Authentication, Firestore Database y Storage)
* Apache Cordova, Android Studio y Gradle

---

## Estructura del Proyecto
* `src/components/AuthPanel.js` - Ejercicio 3: Autenticación con Firebase Auth
* `src/components/FormularioContacto.js` - Ejercicio 2 y 3: Formulario validado + Firestore + Storage
* `src/components/ListaProductos.js` - Ejercicio 1: Componente padre y carrito
* `src/components/ProductoItem.js` - Ejercicio 1: Componente hijo
* `src/App.js` - Enrutamiento principal
* `src/firebaseConfig.js` - Configuración e inicialización de Firebase
* `src/index.js` - Punto de entrada e importación de Bootstrap

---

## Instalación y Ejecución Local
1. Clonar el repositorio: `git clone https://github.com/franciscohuaiquicheo89/examen-francisco-huaiquicheo.git`
2. Entrar a la carpeta: `cd examen-francisco-huaiquicheo`
3. Instalar dependencias: `npm install`
4. Ejecutar en desarrollo: `npm start`
5. Compilar para producción: `npm run build`

---

## Enlaces de Entrega
* **Repositorio GitHub:** https://github.com/franciscohuaiquicheo89/examen-francisco-huaiquicheo
* **Despliegue en Netlify:** https://wonderful-axolotl-1db67a.netlify.app/
* **Video de Presentación:** https://drive.google.com/file/d/12EGe6x0Xo2pGh1YrsIseq7GYrfCG9lBH/view?usp=drive_link
