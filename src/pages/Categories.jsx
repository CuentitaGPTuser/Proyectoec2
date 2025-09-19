import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FiGrid, FiBook, FiArrowRight, FiStar, FiTag } from 'react-icons/fi';
import { productService } from '../services/productService';
import Loading from '../components/UI/Loading';
import '../styles/categories.css';

const Categories = () => {
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('todos');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const productsData = await productService.getProducts();
      setProducts(productsData);
      
      // Extraer categorías únicas de los productos
      const uniqueCategories = [...new Set(productsData.map(product => product.categoria || 'general'))];
      setCategories(['todos', ...uniqueCategories]);
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setLoading(false);
    }
  };

  const getCategoryStats = (category) => {
    if (category === 'todos') {
      return {
        count: products.length,
        books: products.slice(0, 4)
      };
    }
    
    const categoryProducts = products.filter(product => product.categoria === category);
    return {
      count: categoryProducts.length,
      books: categoryProducts.slice(0, 4)
    };
  };

  const getCategoryIcon = (category) => {
    const icons = {
      'ficción': '📖',
      'novela': '📚',
      'ciencia ficción': '🚀',
      'fantasía': '🐉',
      'infantil': '🧸',
      'terror': '👻',
      'romance': '💖',
      'aventura': '🗺️',
      'biografía': '👤',
      'historia': '🏛️',
      'ciencia': '🔬',
      'tecnología': '💻',
      'autoayuda': '💪',
      'poesía': '📜',
      'general': '📑'
    };
    return icons[category] || '📑';
  };

  if (loading) return <Loading />;

  return (
    <div className="categories-page">
      {/* Hero Section */}
      <section className="categories-hero">
        <div className="hero-content">
          <div className="hero-text">
            <h1>
             
              Explora por Categorías
            </h1>
            <p>Descubre libros organizados por géneros y temas. Encuentra exactamente lo que buscas.</p>
          </div>
          <div className="hero-stats">
            <div className="stat">
             
            </div>
          </div>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="categories-section">
        <div className="container">
          <div className="section-header">
            <h2>Todas las Categorías</h2>
            <p>Selecciona una categoría para explorar sus libros</p>
          </div>

          <div className="categories-grid">
            {categories.map(category => {
              const stats = getCategoryStats(category);
              const isSelected = selectedCategory === category;
              
              return (
                <div 
                  key={category} 
                  className={`category-card ${isSelected ? 'selected' : ''}`}
                  onClick={() => setSelectedCategory(category)}
                >
                  <div className="category-icon">
                    {getCategoryIcon(category)}
                  </div>
                  <div className="category-content">
                    <h3>{category === 'todos' ? 'Todos los Libros' : category}</h3>
                    <p className="book-count">{stats.count} libro{stats.count !== 1 ? 's' : ''}</p>
                    
                    {stats.books.length > 0 && (
                      <div className="preview-books">
                        {stats.books.map(book => (
                          <span key={book.id_producto} className="book-tag">
                            {book.nombre}
                          </span>
                        ))}
                        {stats.count > 4 && (
                          <span className="more-books">+{stats.count - 4} más</span>
                        )}
                      </div>
                    )}
                  </div>
                  <div className="category-arrow">
                    <FiArrowRight />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Books in Selected Category */}
      {selectedCategory !== 'todos' && (
        <section className="featured-category-section">
          <div className="container">
            <div className="section-header">
              <h2>
                {selectedCategory} 
                <span className="category-badge">{getCategoryStats(selectedCategory).count} libros</span>
              </h2>
              <Link to={`/productos?category=${selectedCategory}`} className="view-all-link">
                Ver todos en {selectedCategory} <FiArrowRight />
              </Link>
            </div>

            <div className="books-grid">
              {getCategoryStats(selectedCategory).books.map(book => (
                <div key={book.id_producto} className="book-card">
                  <div className="book-placeholder">
                    <span className="book-emoji">📖</span>
                  </div>
                  <div className="book-content">
                    <h4>{book.nombre}</h4>
                    <p className="book-author">{book.autor || 'Autor desconocido'}</p>
                    <div className="book-price">${book.precio}</div>
                    <Link to={`/producto/${book.id_producto}`} className="book-link">
                      Ver detalles <FiArrowRight />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Call to Action */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-content">
            <h2>¿No encuentras lo que buscas?</h2>
            <p>Explora nuestro catálogo completo o contáctanos para recomendaciones personalizadas</p>
            <div className="cta-buttons">
              <Link to="/productos" className="btn-primary">
                <FiBook /> Ver Catálogo Completo
              </Link>
              <Link to="/contacto" className="btn-secondary">
                <FiStar /> Solicitar Recomendación
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Categories;