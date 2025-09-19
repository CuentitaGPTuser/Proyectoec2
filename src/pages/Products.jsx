import React, { useState, useEffect } from 'react';
import { productService } from '../services/productService';
import ProductList from '../components/Products/ProductList';
import SearchBar from '../components/Common/SearchBar';
import Loading from '../components/UI/Loading';
import AddBookForm from '../components/Products/AddBookForm';
import EditBookForm from '../components/Products/EditBookForm';
import { FiPlus, FiFilter, FiBook, FiTrendingUp, FiUsers } from 'react-icons/fi';
import { toast } from 'react-hot-toast';

const Products = () => {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingBook, setEditingBook] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState('todos');

  const categories = ['todos', 'ficción', 'novela', 'ciencia ficción', 'fantasía', 'infantil', 'terror', 'romance', 'aventura'];

  useEffect(() => {
    loadProducts();
  }, []);

  useEffect(() => {
    filterProducts();
  }, [searchTerm, products, selectedCategory]);

  const loadProducts = async () => {
    try {
      setLoading(true);
      const productsData = await productService.getProducts();
      setProducts(productsData);
    } catch (error) {
      toast.error('Error al cargar los libros');
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  const filterProducts = () => {
    let filtered = products;

    // Filtrar por categoría
    if (selectedCategory !== 'todos') {
      filtered = filtered.filter(product => 
        product.categoria === selectedCategory
      );
    }

    // Filtrar por búsqueda
    if (searchTerm) {
      filtered = filtered.filter(product =>
        product.nombre.toUpperCase().includes(searchTerm.toUpperCase()) ||
        (product.descripcion && product.descripcion.toLowerCase().includes(searchTerm.toUpperCase())) ||
        (product.categoria && product.categoria.toLowerCase().includes(searchTerm.toUpperCase()))
      );
    }

    setFilteredProducts(filtered);
  };

  const handleBookAdded = () => {
    loadProducts();
    setShowAddForm(false);
    toast.success('📚 Libro agregado exitosamente');
  };

  const handleBookUpdated = () => {
    loadProducts();
    setEditingBook(null);
    toast.success('📚 Libro actualizado exitosamente');
  };

  const handleEdit = (book) => {
    setEditingBook(book);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('¿Estás seguro de eliminar este libro?')) return;

    try {
      await productService.deleteProduct(id);
      await loadProducts();
      toast.success('🗑️ Libro eliminado exitosamente');
    } catch (error) {
      toast.error('Error al eliminar el libro');
    }
  };

  // Estadísticas simples
  const totalBooks = products.length;
  const totalStock = products.reduce((sum, product) => sum + (parseInt(product.stock) || 0), 0);
  const totalValue = products.reduce((sum, product) => sum + (parseFloat(product.precio) * (parseInt(product.stock) || 0)), 0);

  if (loading) return <Loading />;

  return (
    <div className="products-page">
      {/* Header */}
      <div className="page-header">
        <div>
          <h1>Catálogo de Libros</h1>
          <p>Gestiona y explora tu colección completa</p>
        </div>
        <button
          onClick={() => setShowAddForm(true)}
          className="add-book-btn"
        >
          <FiPlus size={20} />
          Nuevo Libro
        </button>
      </div>

      {/* Estadísticas Rápidas */}
      <div className="statistics-grid">
        <div className="stat-card">
          <div className="stat-value">{totalBooks}</div>
          <div className="stat-label">Libros Totales</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{totalStock}</div>
          <div className="stat-label">Ejemplares en Stock</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">${totalValue.toFixed(2)}</div>
          <div className="stat-label">Valor Total</div>
        </div>
      </div>

      {/* Filtros */}
      <div className="filters-section">
        <div className="search-container">
          <SearchBar
            placeholder="Buscar por título, autor, categoría..."
            value={searchTerm}
            onChange={setSearchTerm}
          />
        </div>

        <div className="category-filter">
          <FiFilter size={20} />
          <select 
            value={selectedCategory} 
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="category-select"
          >
            {categories.map(category => (
              <option key={category} value={category}>
                {category === 'todos' ? 'Todas las categorías' : category.charAt(0).toUpperCase() + category.slice(1)}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Información de resultados */}
      <div className="results-info">
        <p>
          {filteredProducts.length} libro{filteredProducts.length !== 1 ? 's' : ''} encontrado{filteredProducts.length !== 1 ? 's' : ''}
        </p>
        {selectedCategory !== 'todos' && (
          <span className="category-tag">
            Categoría: {selectedCategory}
          </span>
        )}
      </div>

      {/* Lista de Productos o Estado Vacío */}
      {filteredProducts.length > 0 ? (
        <ProductList 
          products={filteredProducts}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      ) : (
        <div className="empty-state">
          <div className="empty-state-icon">📚</div>
          <h3>No se encontraron libros</h3>
          <p>
            {searchTerm || selectedCategory !== 'todos' 
              ? 'Intenta ajustar los filtros de búsqueda o explorar otras categorías'
              : 'Tu biblioteca está vacía. Comienza agregando el primer libro.'
            }
          </p>
          {!searchTerm && selectedCategory === 'todos' && (
            <button 
              onClick={() => setShowAddForm(true)}
              className="add-book-btn"
            >
              <FiPlus size={20} />
              Agregar Primer Libro
            </button>
          )}
        </div>
      )}

      {/* Acciones Rápidas */}
      <div className="quick-actions">
        <div className="quick-action-card" onClick={() => setSelectedCategory('todos')}>
          <div className="quick-action-icon">📊</div>
          <h4>Ver Todos</h4>
          <p>Explora toda la colección</p>
        </div>
        <div className="quick-action-card" onClick={() => setShowAddForm(true)}>
          <div className="quick-action-icon">➕</div>
          <h4>Agregar Libro</h4>
          <p>Añade un nuevo libro</p>
        </div>
        <div className="quick-action-card" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <div className="quick-action-icon">⬆️</div>
          <h4>Volver Arriba</h4>
          <p>Ir al inicio de la página</p>
        </div>
      </div>

      {/* Modales */}
      {showAddForm && (
        <AddBookForm
          onClose={() => setShowAddForm(false)}
          onBookAdded={handleBookAdded}
        />
      )}

      {editingBook && (
        <EditBookForm
          book={editingBook}
          onClose={() => setEditingBook(null)}
          onBookUpdated={handleBookUpdated}
        />
      )}
    </div>
  );
};

export default Products;