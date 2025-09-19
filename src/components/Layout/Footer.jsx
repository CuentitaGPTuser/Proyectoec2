import React from 'react';
import { Link } from 'react-router-dom';
import { 
  FiBookOpen, 
  FiMail, 
  FiPhone, 
  FiMapPin,
  FiFacebook,
  FiInstagram,
  FiTwitter,
  FiHeart
} from 'react-icons/fi';

const Footer = () => {
  return (
    <footer>
      <div className="footer-container">
        {/* Brand */}
        <div className="footer-brand">
          <div className="footer-logo">
            <FiBookOpen size={28} />
            <span>Librería Lizano</span>
          </div>
          <p className="footer-description">
            Tu destino para descubrir grandes historias y autores extraordinarios. 
            Conectamos lectores con las mejores obras literarias.
          </p>
          <div className="footer-social">
            <a href="#" aria-label="Facebook">
              <FiFacebook size={20} />
            </a>
            <a href="#" aria-label="Instagram">
              <FiInstagram size={20} />
            </a>
            <a href="#" aria-label="Twitter">
              <FiTwitter size={20} />
            </a>
          </div>
        </div>

        {/* Enlaces rápidos */}
        <div>
          <h4 className="footer-heading">Explorar</h4>
          <ul className="footer-links">
            <li><Link to="/">Inicio</Link></li>
            <li><Link to="/productos">Todos los Libros</Link></li>
            <li><Link to="/categorias">Por Categoría</Link></li>
            <li><Link to="/ofertas">Ofertas Especiales</Link></li>
          </ul>
        </div>

        {/* Soporte */}
        <div>
          <h4 className="footer-heading">Soporte</h4>
          <ul className="footer-links">
            <li><a href="#">Centro de Ayuda</a></li>
            <li><a href="#">Contactar Soporte</a></li>
            <li><a href="#">Políticas de Privacidad</a></li>
            <li><a href="#">Términos de Servicio</a></li>
          </ul>
        </div>

        {/* Contacto */}
        <div className="footer-contact">
          <h4 className="footer-heading">Contacto</h4>
          <div className="contact-item">
            <FiPhone size={18} />
            <span>+1 (555) 123-4567</span>
          </div>
          <div className="contact-item">
            <FiMail size={18} />
            <span>info@librerializano.com</span>
          </div>
          <div className="contact-item">
            <FiMapPin size={18} />
            <span>Av. Principal #123, Ciudad</span>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>
          © 2025 Librería Lizano. Todos los derechos reservados.
        </p>
        
      </div>
    </footer>
  );
};

export default Footer;