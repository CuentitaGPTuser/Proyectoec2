import React from 'react';
import { Link } from 'react-router-dom';
import { FiBook, FiShoppingCart, FiEye } from 'react-icons/fi';

const ProductCard = ({ product, onEdit, onDelete }) => {
  const getCategoryColor = (category) => {
    const colors = {
      'ficción': 'bg-blue-100 text-blue-800',
      'novela': 'bg-green-100 text-green-800',
      'ciencia ficción': 'bg-purple-100 text-purple-800',
      'fantasía': 'bg-yellow-100 text-yellow-800',
      'infantil': 'bg-pink-100 text-pink-800',
      'general': 'bg-gray-100 text-gray-800'
    };
    return colors[category] || colors['general'];
  };

  return (
    <div className="book-card">
      {/* Placeholder de libro con icono */}
      <div className="book-placeholder">
        <FiBook size={48} className="book-icon" />
        <div className={`category-badge ${getCategoryColor(product.categoria)}`}>
          {product.categoria}
        </div>
      </div>

      <div className="book-content">
        <h3 className="book-title">{product.nombre}</h3>
        
        <p className="book-author">
          {product.autor || 'Autor no especificado'}
        </p>

        <p className="book-description">
          {product.descripcion || 'Sin descripción disponible'}
        </p>

        <div className="book-details">
          <div className="price-section">
            <span className="book-price">${product.precio}</span>
            <span className={`stock-status ${product.stock > 0 ? 'in-stock' : 'out-of-stock'}`}>
              {product.stock > 0 ? `Stock: ${product.stock}` : 'Agotado'}
            </span>
          </div>

          <div className="book-actions">
            <Link
              to={`/producto/${product.id_producto}`}
              className="action-btn view-btn"
            >
              <FiEye size={16} />
              Ver Detalles
            </Link>
            
            <button className="action-btn cart-btn">
              <FiShoppingCart size={16} />
              Agregar
            </button>
          </div>

          {/* Botones de administración */}
          <div className="admin-actions">
            <button 
              onClick={() => onEdit(product)}
              className="edit-btn"
            >
              Editar
            </button>
            <button 
              onClick={() => onDelete(product.id_producto)}
              className="delete-btn"
            >
              Eliminar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;