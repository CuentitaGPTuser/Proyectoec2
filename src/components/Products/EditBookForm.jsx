import React, { useState, useEffect } from 'react';
import { FiX, FiBook, FiDollarSign, FiBox, FiType, FiSave } from 'react-icons/fi';
import { productService } from '../../services/productService';
import { toast } from 'react-hot-toast';

const EditBookForm = ({ book, onClose, onBookUpdated }) => {
  const [formData, setFormData] = useState({
    nombre: '',
    descripcion: '',
    precio: '',
    stock: '',
    categoria: 'ficción',
    autor: ''
  });
  
  const [loading, setLoading] = useState(false);

  const categorias = [
    'ficción', 'novela', 'ciencia ficción', 'fantasía', 
    'infantil', 'terror', 'romance', 'aventura', 'biografía',
    'historia', 'ciencia', 'tecnología', 'autoayuda', 'poesía'
  ];

  useEffect(() => {
    if (book) {
      setFormData({
        nombre: book.nombre || '',
        descripcion: book.descripcion || '',
        precio: book.precio || '',
        stock: book.stock || '',
        categoria: book.categoria || 'ficción',
        autor: book.autor || ''
      });
    }
  }, [book]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validaciones
    if (!formData.nombre.trim()) {
      toast.error('El nombre del libro es requerido');
      return;
    }

    if (formData.precio <= 0) {
      toast.error('El precio debe ser mayor a 0');
      return;
    }

    if (formData.stock < 0) {
      toast.error('El stock no puede ser negativo');
      return;
    }

    setLoading(true);

    try {
      await productService.updateProduct(book.id_producto, formData);
      toast.success('📚 Libro actualizado exitosamente');
      onBookUpdated();
      onClose();
    } catch (error) {
      console.error('Error:', error);
      toast.error('Error al actualizar el libro: ' + (error.message || 'Intenta nuevamente'));
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleNumberChange = (e) => {
    const value = e.target.value;
    if (value === '' || /^\d*\.?\d*$/.test(value)) {
      setFormData({
        ...formData,
        [e.target.name]: value
      });
    }
  };

  if (!book) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <div className="modal-header">
          <h2>
            <FiBook className="header-icon" />
            Editar Libro
          </h2>
          <button onClick={onClose} className="close-btn" disabled={loading}>
            <FiX size={24} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="book-form">
          <div className="form-group">
            <label>
              <FiType className="input-icon" />
              Título del Libro *
            </label>
            <input
              type="text"
              name="nombre"
              value={formData.nombre}
              onChange={handleChange}
              required
              disabled={loading}
            />
          </div>

          <div className="form-group">
            <label>Autor</label>
            <input
              type="text"
              name="autor"
              value={formData.autor}
              onChange={handleChange}
              disabled={loading}
            />
          </div>

          <div className="form-group">
            <label>Descripción</label>
            <textarea
              name="descripcion"
              value={formData.descripcion}
              onChange={handleChange}
              rows="4"
              disabled={loading}
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>
                <FiDollarSign className="input-icon" />
                Precio ($) *
              </label>
              <input
                type="text"
                name="precio"
                value={formData.precio}
                onChange={handleNumberChange}
                required
                disabled={loading}
              />
            </div>

            <div className="form-group">
              <label>
                <FiBox className="input-icon" />
                Stock *
              </label>
              <input
                type="number"
                name="stock"
                value={formData.stock}
                onChange={handleChange}
                min="0"
                required
                disabled={loading}
              />
            </div>
          </div>

          <div className="form-group">
            <label>Categoría</label>
            <select
              name="categoria"
              value={formData.categoria}
              onChange={handleChange}
              disabled={loading}
            >
              {categorias.map(cat => (
                <option key={cat} value={cat}>
                  {cat.charAt(0).toUpperCase() + cat.slice(1)}
                </option>
              ))}
            </select>
          </div>

          <div className="form-info">
            <p>
              <strong>ID:</strong> {book.id_producto} | 
              <strong> Creado:</strong> {new Date().toLocaleDateString()}
            </p>
          </div>

          <div className="form-actions">
            <button
              type="button"
              onClick={onClose}
              disabled={loading}
              className="btn-secondary"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={loading}
              className="btn-primary"
            >
              {loading ? (
                <>
                  <div className="loading-spinner-small"></div>
                  Guardando...
                </>
              ) : (
                <>
                  <FiSave size={18} />
                  Guardar Cambios
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditBookForm;