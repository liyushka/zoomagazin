import { useState, useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Animal from './pages/Animal';
import About from './pages/About';

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [pathname]);

  return null;
}

function App() {
  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.id === product.id);
      if (existingItem) {
        return prevCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prevCart, { ...product, quantity: 1 }];
    });
  };

  const updateQuantity = (id, delta) => {
    setCart((prevCart) =>
      prevCart
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeFromCart = (id) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== id));
  };

  const clearCart = () => {
    setCart([]);
  };

  const totalCartItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="app-wrapper">
      <style>{`
        :root {
          --bg-main: #FAF8F5;
          --bg-surface: #FFFFFF;
          --bg-secondary: #F1EDE6;
          --primary: #1B4332;
          --primary-hover: #122E22;
          --accent: #D97706;
          --accent-hover: #B45309;
          --text-main: #1F2937;
          --text-muted: #57534E;
          --border-color: #E2DDD5;
          --radius-sm: 8px;
          --radius-md: 14px;
          --radius-lg: 20px;
          --transition: all 0.25s cubic-bezier(0.22, 1, 0.36, 1);
        }

        * {
          box-sizing: border-box;
          margin: 0;
          padding: 0;
        }

        html, body {
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, sans-serif;
          background-color: var(--bg-main);
          color: var(--text-main);
          line-height: 1.6;
          -webkit-font-smoothing: antialiased;
          overflow-x: hidden;
        }

        a {
          text-decoration: none;
          color: inherit;
        }

        button {
          font-family: inherit;
          cursor: pointer;
        }

        img {
          max-width: 100%;
          display: block;
        }

        .app-wrapper {
          min-height: 100vh;
          display: flex;
          flex-direction: column;
        }

        .main-content {
          flex: 1;
        }

        .container {
          width: 100%;
          max-width: 1220px;
          margin: 0 auto;
          padding: 0 24px;
        }

        @keyframes fadeUp {
          from {
            opacity: 0;
            transform: translateY(16px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fade-up {
          animation: fadeUp 0.5s ease forwards;
        }

        @media (max-width: 640px) {
          .container {
            padding: 0 16px;
          }
        }
      `}</style>

      <ScrollToTop />

      <Header
        cart={cart}
        totalItems={totalCartItems}
        onUpdateQuantity={updateQuantity}
        onRemoveItem={removeFromCart}
        onClearCart={clearCart}
      />

      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home onAddToCart={addToCart} />} />
          <Route path="/products" element={<Animal onAddToCart={addToCart} />} />
          <Route path="/about" element={<About />} />
          <Route path="*" element={<Home onAddToCart={addToCart} />} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}

export default App; <div className=""></div>