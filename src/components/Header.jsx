import { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';

function Header({
  cart = [],
  totalItems = 0,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);

  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const handleCheckout = () => {
    setOrderPlaced(true);
    setTimeout(() => {
      onClearCart();
      setOrderPlaced(false);
      setCartOpen(false);
    }, 2200);
  };

  return (
    <>
      <style>{`
        .site-header {
          position: sticky;
          top: 0;
          z-index: 100;
          background-color: var(--bg-surface);
          border-bottom: 1.5px solid var(--border-color);
        }

        .header-inner {
          display: flex;
          align-items: center;
          justify-content: space-between;
          height: 76px;
        }

        .brand-logo {
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: 1.4rem;
          font-weight: 800;
          color: var(--primary);
          letter-spacing: -0.02em;
        }

        .brand-badge {
          width: 40px;
          height: 40px;
          background-color: var(--primary);
          color: #FFFFFF;
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.25rem;
          transition: var(--transition);
        }

        .brand-logo:hover .brand-badge {
          background-color: var(--accent);
          transform: rotate(-6deg);
        }

        .nav-links {
          display: flex;
          align-items: center;
          gap: 32px;
        }

        .nav-link {
          font-size: 0.98rem;
          font-weight: 600;
          color: var(--text-muted);
          padding: 8px 4px;
          border-bottom: 2.5px solid transparent;
          transition: var(--transition);
        }

        .nav-link:hover {
          color: var(--primary);
        }

        .nav-link.active {
          color: var(--primary);
          border-bottom-color: var(--accent);
        }

        .header-actions {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .cart-trigger-btn {
          display: flex;
          align-items: center;
          gap: 8px;
          background-color: var(--bg-main);
          color: var(--text-main);
          border: 1.5px solid var(--border-color);
          padding: 9px 16px;
          border-radius: var(--radius-sm);
          font-weight: 600;
          font-size: 0.92rem;
          transition: var(--transition);
        }

        .cart-trigger-btn:hover {
          border-color: var(--primary);
          background-color: var(--bg-secondary);
        }

        .cart-count {
          background-color: var(--primary);
          color: #FFFFFF;
          font-size: 0.78rem;
          font-weight: 700;
          padding: 2px 8px;
          border-radius: 999px;
        }

        .mobile-menu-btn {
          display: none;
          background-color: var(--bg-main);
          border: 1.5px solid var(--border-color);
          border-radius: var(--radius-sm);
          width: 42px;
          height: 42px;
          align-items: center;
          justify-content: center;
          font-size: 1.25rem;
          color: var(--text-main);
        }

        .mobile-drawer {
          display: none;
          background-color: var(--bg-surface);
          border-bottom: 1.5px solid var(--border-color);
          padding: 16px 24px 24px;
        }

        .mobile-drawer.open {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .mobile-nav-link {
          padding: 12px 14px;
          border-radius: var(--radius-sm);
          font-weight: 600;
          color: var(--text-main);
          background-color: var(--bg-main);
          border: 1px solid var(--border-color);
        }

        .mobile-nav-link.active {
          background-color: var(--primary);
          color: #FFFFFF;
          border-color: var(--primary);
        }

        /* Cart Drawer Overlay */
        .cart-overlay {
          position: fixed;
          inset: 0;
          background-color: rgba(17, 24, 39, 0.45);
          z-index: 200;
          display: flex;
          justify-content: flex-end;
        }

        .cart-panel {
          width: 100%;
          max-width: 420px;
          background-color: var(--bg-surface);
          height: 100%;
          display: flex;
          flex-direction: column;
          border-left: 1.5px solid var(--border-color);
        }

        .cart-panel-header {
          padding: 20px 24px;
          border-bottom: 1.5px solid var(--border-color);
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .cart-panel-header h3 {
          font-size: 1.2rem;
          font-weight: 700;
          color: var(--primary);
        }

        .close-cart-btn {
          background-color: var(--bg-main);
          border: 1.5px solid var(--border-color);
          width: 34px;
          height: 34px;
          border-radius: 8px;
          font-size: 1.1rem;
          color: var(--text-main);
        }

        .cart-items-list {
          flex: 1;
          overflow-y: auto;
          padding: 20px 24px;
          display: flex;
          flex-direction: column;
          gap: 14px;
        }

        .cart-empty-box {
          text-align: center;
          padding: 60px 20px;
          color: var(--text-muted);
        }

        .cart-item-row {
          display: flex;
          gap: 14px;
          padding: 12px;
          background-color: var(--bg-main);
          border: 1.5px solid var(--border-color);
          border-radius: var(--radius-md);
          align-items: center;
        }

        .cart-item-img {
          width: 64px;
          height: 64px;
          border-radius: 10px;
          object-fit: cover;
          border: 1px solid var(--border-color);
        }

        .cart-item-info {
          flex: 1;
        }

        .cart-item-title {
          font-weight: 700;
          font-size: 0.95rem;
          color: var(--text-main);
        }

        .cart-item-price {
          font-size: 0.88rem;
          color: var(--primary);
          font-weight: 700;
          margin-top: 2px;
        }

        .qty-controls {
          display: flex;
          align-items: center;
          gap: 8px;
          margin-top: 8px;
        }

        .qty-btn {
          width: 26px;
          height: 26px;
          border-radius: 6px;
          border: 1.5px solid var(--border-color);
          background-color: var(--bg-surface);
          font-weight: 700;
          color: var(--text-main);
        }

        .qty-btn:hover {
          border-color: var(--primary);
        }

        .remove-item-btn {
          background: transparent;
          border: none;
          color: #DC2626;
          font-size: 0.82rem;
          font-weight: 600;
          margin-left: auto;
        }

        .cart-panel-footer {
          padding: 20px 24px;
          border-top: 1.5px solid var(--border-color);
          background-color: var(--bg-main);
        }

        .subtotal-row {
          display: flex;
          justify-content: space-between;
          font-size: 1.1rem;
          font-weight: 800;
          margin-bottom: 14px;
          color: var(--text-main);
        }

        .checkout-btn {
          width: 100%;
          padding: 13px;
          background-color: var(--primary);
          color: #FFFFFF;
          border: none;
          border-radius: var(--radius-sm);
          font-weight: 700;
          font-size: 1rem;
          transition: var(--transition);
        }

        .checkout-btn:hover {
          background-color: var(--primary-hover);
        }

        .order-success-banner {
          background-color: #DCFCE7;
          border: 1.5px solid #16A34A;
          color: #166534;
          padding: 16px;
          border-radius: var(--radius-sm);
          text-align: center;
          font-weight: 700;
        }

        @media (max-width: 768px) {
          .nav-links {
            display: none;
          }

          .mobile-menu-btn {
            display: flex;
          }
        }
      `}</style>

      <header className="site-header">
        <div className="container header-inner">
          <Link
            to="/"
            className="brand-logo"
            onClick={() => setMobileMenuOpen(false)}
          >
            <span className="brand-badge">🐾</span>
            <span>ZooMarket</span>
          </Link>

          <nav className="nav-links" aria-label="Main Navigation">
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                isActive ? 'nav-link active' : 'nav-link'
              }
            >
              Home
            </NavLink>
            <NavLink
              to="/products"
              className={({ isActive }) =>
                isActive ? 'nav-link active' : 'nav-link'
              }
            >
              Products
            </NavLink>
            <NavLink
              to="/about"
              className={({ isActive }) =>
                isActive ? 'nav-link active' : 'nav-link'
              }
            >
              About
            </NavLink>
          </nav>

          <div className="header-actions">
            <button
              type="button"
              className="cart-trigger-btn"
              onClick={() => setCartOpen(true)}
              aria-label="Open shopping cart"
            >
              <span>🛒 Cart</span>
              <span className="cart-count">{totalItems}</span>
            </button>

            <button
              type="button"
              className="mobile-menu-btn"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? '✕' : '☰'}
            </button>
          </div>
        </div>

        <div className={`mobile-drawer ${mobileMenuOpen ? 'open' : ''}`}>
          <NavLink
            to="/"
            end
            onClick={() => setMobileMenuOpen(false)}
            className={({ isActive }) =>
              isActive ? 'mobile-nav-link active' : 'mobile-nav-link'
            }
          >
            Home
          </NavLink>
          <NavLink
            to="/products"
            onClick={() => setMobileMenuOpen(false)}
            className={({ isActive }) =>
              isActive ? 'mobile-nav-link active' : 'mobile-nav-link'
            }
          >
            Products
          </NavLink>
          <NavLink
            to="/about"
            onClick={() => setMobileMenuOpen(false)}
            className={({ isActive }) =>
              isActive ? 'mobile-nav-link active' : 'mobile-nav-link'
            }
          >
            About
          </NavLink>
        </div>
      </header>

      {cartOpen && (
        <div
          className="cart-overlay"
          onClick={(e) => {
            if (e.target === e.currentTarget) setCartOpen(false);
          }}
        >
          <div className="cart-panel">
            <div className="cart-panel-header">
              <h3>Your Cart ({totalItems})</h3>
              <button
                type="button"
                className="close-cart-btn"
                onClick={() => setCartOpen(false)}
              >
                ✕
              </button>
            </div>

            <div className="cart-items-list">
              {orderPlaced ? (
                <div className="order-success-banner">
                  ✅ Buyurtmangiz muvaffaqiyatli qabul qilindi! Tez orada
                  yetkazib beramiz.
                </div>
              ) : cart.length === 0 ? (
                <div className="cart-empty-box">
                  <p style={{ fontSize: '2.4rem', marginBottom: '8px' }}>🛍️</p>
                  <p style={{ fontWeight: 700, color: 'var(--text-main)' }}>
                    Savatchangiz hozircha bo'sh
                  </p>
                  <p style={{ fontSize: '0.9rem', marginTop: '4px' }}>
                    Sevimli uy hayvoningiz uchun mahsulotlarni tanlang.
                  </p>
                </div>
              ) : (
                cart.map((item) => (
                  <div key={item.id} className="cart-item-row">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="cart-item-img"
                    />
                    <div className="cart-item-info">
                      <div className="cart-item-title">{item.name}</div>
                      <div className="cart-item-price">
                        ${(item.price * item.quantity).toFixed(2)}
                      </div>
                      <div className="qty-controls">
                        <button
                          type="button"
                          className="qty-btn"
                          onClick={() => onUpdateQuantity(item.id, -1)}
                        >
                          -
                        </button>
                        <span style={{ fontWeight: 700, fontSize: '0.9rem' }}>
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          className="qty-btn"
                          onClick={() => onUpdateQuantity(item.id, 1)}
                        >
                          +
                        </button>
                        <button
                          type="button"
                          className="remove-item-btn"
                          onClick={() => onRemoveItem(item.id)}
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {cart.length > 0 && !orderPlaced && (
              <div className="cart-panel-footer">
                <div className="subtotal-row">
                  <span>Total:</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <button
                  type="button"
                  className="checkout-btn"
                  onClick={handleCheckout}
                >
                  Place Order
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}

export default Header;