import React from 'react';
import logo from './yo.png';
import './App.css';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        {/* 1. Foto estática (sin animación) */}
        <img 
        src={logo} 
        alt="Juan Ramon" 
        style={{ width: '250px', height: '250px', borderRadius: '50%', objectFit: 'cover', marginBottom: '20px' }} 
        />
        {/* 2. Título */}
        <h1 className="titulo-negro">Evaluación Parcial 1</h1>

        {/* 3. Tu nombre */}
        <p className="texto-alumno">
          Alumno(a): <strong>Juan Ramon Garcia Morales</strong>
        </p>

        {/* 4. Enlaces en lista (uno arriba del otro) */}
        <div className="contenedor-vertical">
          <a 
            href="https://www.linkedin.com/in/juan-ramon-garcia-morales-5598953aa" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="link-linkedin"
          >
            Mi Perfil de LinkedIn
          </a>

          <a 
            href="/documentacion.html" className="btn-docs">
  
            Documentación Parcial 1
          </a>
        </div>
      </header>
    </div>
  );
}

export default App;