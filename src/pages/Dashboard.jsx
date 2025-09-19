import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FiArrowRight, FiStar, FiTruck, FiRefreshCw, FiShield, FiChevronDown } from 'react-icons/fi';
import { productService } from '../services/productService';
import Loading from '../components/UI/Loading';

const Dashboard = () => {
  const [featuredBooks, setFeaturedBooks] = useState([]);
  const [displayedBooks, setDisplayedBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);

  // Configuración de paginación
  const BOOKS_PER_PAGE = 6;

  useEffect(() => {
    loadFeaturedBooks();
  }, []);

  useEffect(() => {
    updateDisplayedBooks();
  }, [featuredBooks, currentPage]);

  const loadFeaturedBooks = async () => {
    try {
      const products = await productService.getProducts();
      setFeaturedBooks(products);
    } catch (error) {
      console.error('Error loading books:', error);
      // Datos de ejemplo si falla la API
      setFeaturedBooks([
        {
          id_producto: 1,
          nombre: "Cien años de soledad",
          autor: "Gabriel García Márquez",
          precio: 25.99,
          descripcion: "Una obra maestra del realismo mágico que narra la historia de la familia Buendía en Macondo."
        },
        {
          id_producto: 2,
          nombre: "Don Quijote de la Mancha",
          autor: "Miguel de Cervantes",
          precio: 29.99,
          descripcion: "La novela más importante de la literatura española y una de las principales de la literatura universal."
        },
        {
          id_producto: 3,
          nombre: "1984",
          autor: "George Orwell",
          precio: 19.99,
          descripcion: "Una distopía que presenta un futuro totalitario bajo el control del Gran Hermano."
        },
        {
          id_producto: 4,
          nombre: "El principito",
          autor: "Antoine de Saint-Exupéry",
          precio: 15.99,
          descripcion: "Una novela corta y la obra más famosa del escritor y aviador francés Antoine de Saint-Exupéry."
        },
        {
          id_producto: 5,
          nombre: "Harry Potter y la piedra filosofal",
          autor: "J.K. Rowling",
          precio: 22.50,
          descripcion: "El primer libro de la serie fantástica sobre el joven mago Harry Potter."
        },
        {
          id_producto: 6,
          nombre: "Orgullo y prejuicio",
          autor: "Jane Austen",
          precio: 18.75,
          descripcion: "Una novela de romance que sigue la historia de Elizabeth Bennet y el señor Darcy."
        },
        {
          id_producto: 7,
          nombre: "Crónica de una muerte anunciada",
          autor: "Gabriel García Márquez",
          precio: 21.99,
          descripcion: "Una novela que reconstruye las horas previas al asesinato de Santiago Nasar."
        },
        {
          id_producto: 8,
          nombre: "El amor en los tiempos del cólera",
          autor: "Gabriel García Márquez",
          precio: 27.50,
          descripcion: "Una historia de amor que abarca más de cincuenta años de espera y pasión."
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const updateDisplayedBooks = () => {
    const endIndex = currentPage * BOOKS_PER_PAGE;
    setDisplayedBooks(featuredBooks.slice(0, endIndex));
  };

  const loadMoreBooks = () => {
    setCurrentPage(prev => prev + 1);
  };

  // Calcula si hay más libros por cargar
  const hasMoreBooks = displayedBooks.length < featuredBooks.length;
  const showingText = `Mostrando ${displayedBooks.length} de ${featuredBooks.length} libros disponibles`;

  if (loading) return <Loading />;

  return (
    <div className="dashboard-page">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>Bienvenido a Librería Lizano</h1>
          <p>Descubre miles de libros y encuentra tu próxima aventura literaria</p>
          <Link to="/productos" className="hero-btn">
            <span>Explorar Catálogo Completo</span>
            <FiArrowRight className="btn-icon" />
          </Link>
        </div>
      </section>

      {/* Featured Books */}
      <section className="featured-section">
        <div className="section-container">
          <div className="section-header">
            <h2>Nuestra Colección</h2>
            <p>Explora los libros más destacados de nuestra biblioteca</p>
          </div>

          <div className="books-grid">
            {displayedBooks.map((book) => (
              <div key={book.id_producto} className="book-card">
                <div className="book-placeholder">
                  <span className="book-emoji">📖</span>
                  <div className="category-badge">
                    {book.categoria || 'General'}
                  </div>
                </div>
                
                <div className="book-content">
                  <h3 className="book-title">{book.nombre}</h3>
                  
                  <p className="book-author">
                    por {book.autor || 'Autor desconocido'}
                  </p>

                  <p className="book-description">
                    {book.descripcion || 'Sin descripción disponible'}
                  </p>

                  <div className="book-details">
                    <div className="price-section">
                      <span className="book-price">${book.precio}</span>
                      <span className={`stock-status ${book.stock > 0 ? 'in-stock' : 'out-of-stock'}`}>
                        {book.stock > 0 ? `Stock: ${book.stock}` : 'Agotado'}
                      </span>
                    </div>

                    <Link
                      to={`/producto/${book.id_producto}`}
                      className="book-btn"
                    >
                      Ver Detalles
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Botón "Explorar más" */}
          {hasMoreBooks && (
            <div className="load-more-section">
              <button onClick={loadMoreBooks} className="load-more-btn">
                <FiChevronDown size={20} />
                Explorar más libros
                <span className="remaining-count">
                  (+{featuredBooks.length - displayedBooks.length} más)
                </span>
              </button>
            </div>
          )}

          {/* Información de resultados */}
          <div className="results-info">
            <p>{showingText}</p>
          </div>

          {/* Mensaje cuando no hay más libros */}
          {!hasMoreBooks && featuredBooks.length > 0 && (
            <div className="end-of-results">
              <p>🎉 ¡Has explorado todos nuestros libros!</p>
              <Link to="/productos" className="view-all-btn">
                Ver catálogo completo
              </Link>
            </div>
          )}

          {/* Mensaje cuando no hay libros */}
          {featuredBooks.length === 0 && (
            <div className="no-books">
              <div className="no-books-content">
                <h3>📚 Aún no hay libros en la biblioteca</h3>
                <p>Se el primero en agregar un libro a nuestra colección</p>
                <Link to="/productos" className="add-first-book-btn">
                  Agregar primer libro
                </Link>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="section-container">
          <div className="features-grid">
            <div className="feature-item">
              <div className="feature-icon">
                <FiTruck size={32} />
              </div>
              <h3>Envío Gratis</h3>
              <p>En compras mayores a $50 en todo el país</p>
            </div>
            
            <div className="feature-item">
              <div className="feature-icon">
                <FiRefreshCw size={32} />
              </div>
              <h3>Devoluciones</h3>
              <p>30 días para devolver sin complicaciones</p>
            </div>
            
            <div className="feature-item">
              <div className="feature-icon">
                <FiShield size={32} />
              </div>
              <h3>Pago Seguro</h3>
              <p>Transacciones protegidas y encriptadas</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Dashboard;