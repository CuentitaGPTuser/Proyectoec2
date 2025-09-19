import React from 'react';
import { FiBookOpen } from 'react-icons/fi';

const Loading = () => {
  return (
    <div className="loading-container">
      <div className="loading-spinner">
        <FiBookOpen className="spinner-icon" />
      </div>
      <div className="loading-text">
        <h3>Cargando Biblioteca</h3>
        <p>Preparando las mejores historias para ti...</p>
      </div>
    </div>
  );
};

export default Loading;