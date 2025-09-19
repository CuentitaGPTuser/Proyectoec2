import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  FiBookOpen, 
  FiSearch, 
  FiShoppingCart, 
  FiUser,
  FiMenu,
  FiX 
} from 'react-icons/fi';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <header>
      <div className="header-container">
        {/* Logo */}
        <Link to="/" className="logo">
          <div className="logo-icon">
            <FiBookOpen size={24} />
          </div>
          <span className="logo-text">
            Librería<span className="logo-accent">Lizano</span>
          </span>
        </Link>

        {/* Navegación Desktop */}
        <nav className="desktop-nav">
          <Link to="/" className={isActive('/') ? 'nav-link active' : 'nav-link'}>
            Inicio
          </Link>
          <Link to="/productos" className={isActive('/productos') ? 'nav-link active' : 'nav-link'}>
            Libros
          </Link>
          <Link to="/categorias" className={isActive('/categorias') ? 'nav-link active' : 'nav-link'}>
            Categorías
          </Link>
          <Link to="/ofertas" className={isActive('/ofertas') ? 'nav-link active' : 'nav-link'}>
            Ofertas
          </Link>
        </nav>

        {/* Acciones */}
        <div className="header-actions">
          <div className="search-container">
            <FiSearch className="search-icon" />
            <input
              type="text"
              placeholder="Buscar libros..."
              className="search-input"
            />
          </div>

          <Link to="/carrito" className="cart-btn">
            <FiShoppingCart size={20} />
            <span className="cart-count">3</span>
          </Link>

          <Link to="/login" className="user-btn">
            <FiUser size={20} />
          </Link>

          {/* Mobile menu button */}
          <button 
            className="mobile-menu-btn"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="mobile-menu">
          <nav className="mobile-nav">
            <Link to="/" onClick={() => setIsMenuOpen(false)}>Inicio</Link>
            <Link to="/productos" onClick={() => setIsMenuOpen(false)}>Libros</Link>
            <Link to="/categorias" onClick={() => setIsMenuOpen(false)}>Categorías</Link>
            <Link to="/ofertas" onClick={() => setIsMenuOpen(false)}>Ofertas</Link>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;