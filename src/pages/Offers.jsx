import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FiPercent, FiClock, FiGift, FiArrowRight, FiStar } from 'react-icons/fi';
import { productService } from '../services/productService';
import Loading from '../components/UI/Loading';
import '../styles/offers.css';

const Offers = () => {
  const [offers, setOffers] = useState([]);
  const [featuredOffers, setFeaturedOffers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  useEffect(() => {
    loadOffers();
    startCountdown();
  }, []);

  const loadOffers = async () => {
    try {
      const products = await productService.getProducts();
      
      // Simular ofertas (en una app real vendrían de la API)
      const offersList = products.slice(0, 8).map((product, index) => ({
        ...product,
        discount: [15, 20, 30, 25, 10, 40, 35, 50][index % 8],
        oldPrice: (parseFloat(product.precio) * 1.3).toFixed(2),
        expires: new Date(Date.now() + (index + 1) * 24 * 60 * 60 * 1000) // 1-8 días en el futuro
      }));
      
      setOffers(offersList);
      setFeaturedOffers(offersList.slice(0, 3));
    } catch (error) {
      console.error('Error loading offers:', error);
    } finally {
      setLoading(false);
    }
  };

  const startCountdown = () => {
    const interval = setInterval(() => {
      const now = new Date();
      const targetDate = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000); // 7 días desde ahora
      
      const difference = targetDate - now;
      
      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((difference % (1000 * 60)) / 1000)
        });
      }
    }, 1000);

    return () => clearInterval(interval);
  };

  const formatTime = (time) => {
    return time < 10 ? `0${time}` : time;
  };

  if (loading) return <Loading />;

  return (
    <div className="offers-page">
      {/* Hero Section with Countdown */}
      <section className="offers-hero">
        <div className="hero-content">
          <div className="hero-text">
            <div className="badge">
              <FiGift /> Ofertas Especiales
            </div>
            <h1>Descuentos Exclusivos</h1>
            <p>Aprovecha nuestras ofertas limitadas en los mejores libros. ¡No pierdas esta oportunidad!</p>
            
            <div className="countdown">
              <div className="countdown-item">
                <span className="number">{formatTime(timeLeft.days)}</span>
                <span className="label">Días</span>
              </div>
              <div className="countdown-separator">:</div>
              <div className="countdown-item">
                <span className="number">{formatTime(timeLeft.hours)}</span>
                <span className="label">Horas</span>
              </div>
              <div className="countdown-separator">:</div>
              <div className="countdown-item">
                <span className="number">{formatTime(timeLeft.minutes)}</span>
                <span className="label">Min</span>
              </div>
              <div className="countdown-separator">:</div>
              <div className="countdown-item">
                <span className="number">{formatTime(timeLeft.seconds)}</span>
                <span className="label">Seg</span>
              </div>
            </div>
          </div>
          
          <div className="hero-featured">
            {featuredOffers.map(offer => (
              <div key={offer.id_producto} className="featured-offer">
                <div className="offer-badge">-{offer.discount}%</div>
                <div className="offer-book">
                  <span className="book-emoji">📖</span>
                </div>
                <div className="offer-info">
                  <h4>{offer.nombre}</h4>
                  <div className="price-container">
                    <span className="old-price">${offer.oldPrice}</span>
                    <span className="new-price">${offer.precio}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* All Offers Grid */}
      <section className="offers-section">
        <div className="container">
          <div className="section-header">
            <h2>Todas las Ofertas</h2>
            <p>Descuentos especiales en nuestra selección de libros</p>
          </div>

          <div className="offers-grid">
            {offers.map(offer => (
              <div key={offer.id_producto} className="offer-card">
                <div className="offer-header">
                  <div className="discount-badge">
                    <FiPercent /> -{offer.discount}%
                  </div>
                  <div className="time-left">
                    <FiClock /> {Math.ceil((offer.expires - new Date()) / (1000 * 60 * 60 * 24))}d
                  </div>
                </div>
                
                <div className="offer-body">
                  <div className="book-placeholder">
                    <span className="book-emoji">📖</span>
                  </div>
                  
                  <div className="offer-content">
                    <h3>{offer.nombre}</h3>
                    <p className="book-author">{offer.autor || 'Autor desconocido'}</p>
                    
                    <div className="price-section">
                      <div className="price-container">
                        <span className="old-price">${offer.oldPrice}</span>
                        <span className="new-price">${offer.precio}</span>
                      </div>
                      <span className="you-save">Ahorras ${(offer.oldPrice - offer.precio).toFixed(2)}</span>
                    </div>

                    <div className="stock-info">
                      <span className="stock-badge">✓ En stock</span>
                      <span className="rating">⭐ 4.8</span>
                    </div>
                  </div>
                </div>

                <div className="offer-footer">
                  <Link to={`/producto/${offer.id_producto}`} className="offer-btn">
                    Ver Oferta <FiArrowRight />
                  </Link>
                  <button className="wishlist-btn">
                    <FiStar />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Special Promotion */}
      <section className="promotion-section">
        <div className="container">
          <div className="promotion-card">
            <div className="promotion-content">
              <div className="promotion-badge">🎁 OFERTA ESPECIAL</div>
              <h2>3x2 en Libros Seleccionados</h2>
              <p>Lleva 3 libros y paga solo 2. Aplican términos y condiciones.</p>
              <div className="promotion-features">
                <span>✓ Válido hasta agotar stock</span>
                <span>✓ Incluye bestsellers</span>
                <span>✓ Aplicable online y en tienda</span>
              </div>
              <Link to="/productos" className="btn-primary">
                Ver Libros Incluidos
              </Link>
            </div>
            <div className="promotion-image">
              <div className="promotion-emoji">🎉</div>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="newsletter-section">
        <div className="container">
          <div className="newsletter-content">
            <h2>¡No te pierdas las próximas ofertas!</h2>
            <p>Suscríbete a nuestro newsletter y recibe descuentos exclusivos antes que nadie</p>
            <div className="newsletter-form">
              <input 
                type="email" 
                placeholder="tu.email@ejemplo.com"
                className="email-input"
              />
              <button className="subscribe-btn">
                Suscribirme <FiArrowRight />
              </button>
            </div>
            <p className="privacy-note">
              Respetamos tu privacidad. Puedes darte de baja en cualquier momento.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Offers;