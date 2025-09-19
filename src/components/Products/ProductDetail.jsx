import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { FiArrowLeft, FiEdit, FiTrash2, FiShoppingCart, FiStar, FiShare, FiHeart, FiPackage, FiDollarSign, FiTag, FiBook } from 'react-icons/fi';
import { productService } from '../../services/productService';
import Loading from '../../components/UI/Loading';
import { toast } from 'react-hot-toast';
import '../../styles/product-detail.css';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('details');

  useEffect(() => {
    loadProduct();
  }, [id]);

  const loadProduct = async () => {
    try {
      const productData = await productService.getProductById(id);
      setProduct(productData);
    } catch (error) {
      toast.error('Error al cargar el producto');
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = () => {
    toast.success(`🛒 Agregado ${quantity} "${product.nombre}" al carrito`);
  };

  const handleEdit = () => {
    setEditing(true);
  };

  const handleSave = async (updatedProduct) => {
    try {
      await productService.updateProduct(id, updatedProduct);
      setProduct(updatedProduct);
      setEditing(false);
      toast.success('✅ Producto actualizado exitosamente');
    } catch (error) {
      toast.error('❌ Error al actualizar el producto');
    }
  };

  const handleDelete = async () => {
    if (window.confirm('¿Estás seguro de eliminar este producto?')) {
      try {
        await productService.deleteProduct(id);
        toast.success('🗑️ Producto eliminado exitosamente');
        navigate('/productos');
      } catch (error) {
        toast.error('❌ Error al eliminar el producto');
      }
    }
  };

  const getCategoryColor = (category) => {
    const colors = {
      'ficción': 'bg-blue-100 text-blue-800',
      'novela': 'bg-green-100 text-green-800',
      'ciencia ficción': 'bg-purple-100 text-purple-800',
      'fantasía': 'bg-yellow-100 text-yellow-800',
      'infantil': 'bg-pink-100 text-pink-800',
      'terror': 'bg-red-100 text-red-800',
      'romance': 'bg-rose-100 text-rose-800',
      'aventura': 'bg-orange-100 text-orange-800',
      'general': 'bg-gray-100 text-gray-800'
    };
    return colors[category] || colors['general'];
  };

  if (loading) return <Loading />;
  if (!product) return <div>Producto no encontrado</div>;

  return (
    <div className="product-detail-page">
      {/* Breadcrumb Navigation */}
      <nav className="breadcrumb">
        <div className="container">
          <Link to="/productos" className="breadcrumb-link">
            <FiArrowLeft /> Volver a Productos
          </Link>
          <span className="breadcrumb-separator">/</span>
          <span className="breadcrumb-current">{product.nombre}</span>
        </div>
      </nav>

      <div className="container">
        <div className="product-detail-grid">
          {/* Product Image Section */}
          <div className="product-image-section">
            <div className="product-image">
              <div className="image-placeholder">
                <FiBook className="book-icon" />
                <div className={`category-badge ${getCategoryColor(product.categoria)}`}>
                  {product.categoria}
                </div>
              </div>
            </div>
            
            <div className="image-actions">
              <button className="action-btn favorite">
                <FiHeart /> Guardar
              </button>
              <button className="action-btn share">
                <FiShare /> Compartir
              </button>
            </div>
          </div>

          {/* Product Info Section */}
          <div className="product-info-section">
            <div className="product-header">
              <h1 className="product-title">{product.nombre}</h1>
              <div className="product-meta">
                <span className="product-author">por {product.autor || 'Autor desconocido'}</span>
                <div className="product-rating">
                  <FiStar className="star" />
                  <FiStar className="star" />
                  <FiStar className="star" />
                  <FiStar className="star" />
                  <FiStar className="star" />
                  <span className="rating-text">4.8 (124 reviews)</span>
                </div>
              </div>
            </div>

            {/* Price Section */}
            <div className="price-section">
              <div className="current-price">${product.precio}</div>
              <div className="price-comparison">
                <span className="original-price">${(product.precio * 1.2).toFixed(2)}</span>
                <span className="discount">20% OFF</span>
              </div>
            </div>

            {/* Stock & Actions */}
            <div className="stock-section">
              <div className="stock-info">
                <FiPackage className="stock-icon" />
                <span className={`stock-status ${product.stock > 0 ? 'in-stock' : 'out-of-stock'}`}>
                  {product.stock > 0 ? `${product.stock} disponibles` : 'Agotado'}
                </span>
              </div>
              
              {product.stock > 0 && (
                <div className="quantity-selector">
                  <label>Cantidad:</label>
                  <select 
                    value={quantity} 
                    onChange={(e) => setQuantity(parseInt(e.target.value))}
                    className="quantity-select"
                  >
                    {[...Array(Math.min(product.stock, 10)).keys()].map(num => (
                      <option key={num + 1} value={num + 1}>
                        {num + 1}
                      </option>
                    ))}
                  </select>
                </div>
              )}
            </div>

            {/* Action Buttons */}
            <div className="action-buttons">
              <button 
                onClick={handleAddToCart}
                disabled={product.stock === 0}
                className="add-to-cart-btn"
              >
                <FiShoppingCart />
                {product.stock > 0 ? 'Agregar al Carrito' : 'Sin Stock'}
              </button>
              
              <div className="secondary-actions">
                <button onClick={handleEdit} className="edit-btn">
                  <FiEdit /> Editar
                </button>
                <button onClick={handleDelete} className="delete-btn">
                  <FiTrash2 /> Eliminar
                </button>
              </div>
            </div>

            {/* Product Features */}
            <div className="product-features">
              <div className="feature">
                <FiPackage /> Envío gratis en compras mayores a $50
              </div>
              <div className="feature">
                <FiStar /> 30 días para devolución
              </div>
              <div className="feature">
                <FiDollarSign /> Pago seguro
              </div>
            </div>
          </div>
        </div>

        {/* Product Tabs */}
        <div className="product-tabs">
          <div className="tabs-header">
            <button 
              className={`tab ${activeTab === 'details' ? 'active' : ''}`}
              onClick={() => setActiveTab('details')}
            >
              Detalles
            </button>
            <button 
              className={`tab ${activeTab === 'description' ? 'active' : ''}`}
              onClick={() => setActiveTab('description')}
            >
              Descripción
            </button>
            <button 
              className={`tab ${activeTab === 'reviews' ? 'active' : ''}`}
              onClick={() => setActiveTab('reviews')}
            >
              Reseñas (124)
            </button>
          </div>

          <div className="tab-content">
            {activeTab === 'details' && (
              <div className="details-content">
                <div className="specs-grid">
                  <div className="spec">
                    <span className="spec-label">ISBN:</span>
                    <span className="spec-value">978-3-16-148410-0</span>
                  </div>
                  <div className="spec">
                    <span className="spec-label">Páginas:</span>
                    <span className="spec-value">328</span>
                  </div>
                  <div className="spec">
                    <span className="spec-label">Editorial:</span>
                    <span className="spec-value">Penguin Random House</span>
                  </div>
                  <div className="spec">
                    <span className="spec-label">Idioma:</span>
                    <span className="spec-value">Español</span>
                  </div>
                  <div className="spec">
                    <span className="spec-label">Formato:</span>
                    <span className="spec-value">Tapa blanda</span>
                  </div>
                  <div className="spec">
                    <span className="spec-label">Publicación:</span>
                    <span className="spec-value">2023</span>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'description' && (
              <div className="description-content">
                <p>
                  {product.descripcion || 'Este libro no tiene descripción disponible. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation.'}
                </p>
                <h4>Características principales:</h4>
                <ul>
                  <li>Narración envolvente y emocionante</li>
                  <li>Personajes bien desarrollados</li>
                  <li>Tema relevante y contemporáneo</li>
                  <li>Perfecto para lectores de todas las edades</li>
                </ul>
              </div>
            )}

            {activeTab === 'reviews' && (
              <div className="reviews-content">
                <div className="reviews-summary">
                  <div className="average-rating">
                    <div className="rating-score">4.8</div>
                    <div className="rating-stars">
                      <FiStar /><FiStar /><FiStar /><FiStar /><FiStar />
                    </div>
                    <div className="rating-count">124 reseñas</div>
                  </div>
                  
                  <div className="rating-bars">
                    {[5, 4, 3, 2, 1].map(stars => (
                      <div key={stars} className="rating-bar">
                        <span className="stars">{stars} ★</span>
                        <div className="bar">
                          <div 
                            className="bar-fill" 
                            style={{ width: `${[80, 15, 3, 1, 1][stars-1]}%` }}
                          ></div>
                        </div>
                        <span className="percentage">{[80, 15, 3, 1, 1][stars-1]}%</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Related Products */}
        <section className="related-products">
          <h2>Productos relacionados</h2>
          <div className="related-grid">
            {[1, 2, 3, 4].map(item => (
              <div key={item} className="related-card">
                <div className="related-image">
                  <FiBook />
                </div>
                <div className="related-info">
                  <h4>Libro relacionado {item}</h4>
                  <p className="related-price">${25 + item * 5}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Edit Modal (simplificado) */}
      {editing && (
        <div className="edit-modal-overlay">
          <div className="edit-modal">
            <h2>Editar Producto</h2>
            {/* Aquí iría el formulario de edición */}
            <div className="modal-actions">
              <button onClick={() => setEditing(false)} className="cancel-btn">
                Cancelar
              </button>
              <button onClick={() => handleSave(product)} className="save-btn">
                Guardar Cambios
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductDetail;