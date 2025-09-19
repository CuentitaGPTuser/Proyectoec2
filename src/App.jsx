import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Header from './components/Layout/Header';
import Footer from './components/Layout/Footer';
import Dashboard from './pages/Dashboard';
import Products from './pages/Products';
import ProductDetail from './components/Products/ProductDetail';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import Categories from './pages/Categories';
import Offers from './pages/Offers';

function App() {
  return (
    <Router>
      {/* Layout principal */}
      <div className="min-h-screen flex flex-col bg-gray-50">
        <Header />
        
        {/* Contenido principal que crece */}
        <main className="flex-1 w-full">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/productos" element={<Products />} />
            <Route path="/producto/:id" element={<ProductDetail />} />
            <Route path="/carrito" element={<Cart />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/categorias" element={<Categories />} />
            <Route path="/ofertas" element={<Offers />} />
          </Routes>
        </main>
        
        <Footer />
        
        <Toaster 
          position="top-right"
          toastOptions={{
            duration: 3000,
            style: {
              background: '#059669',
              color: '#fff',
            },
          }}
        />
      </div>
    </Router>
  );
}

export default App;