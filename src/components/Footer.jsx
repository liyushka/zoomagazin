import { Link } from 'react-router-dom';

function Footer() {
  return (
    <footer className="site-footer">
      <style>{`
        .site-footer {
          background-color: var(--primary);
          color: #F3F4F6;
          margin-top: 72px;
          border-top: 3px solid var(--accent);
        }

        .footer-grid {
          display: grid;
          grid-template-columns: 1.5fr 1fr 1fr 1.2fr;
          gap: 36px;
          padding: 56px 0 40px;
        }

        .footer-brand {
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: 1.35rem;
          font-weight: 800;
          color: #FFFFFF;
          margin-bottom: 14px;
        }

        .footer-desc {
          color: #D1D5DB;
          font-size: 0.94rem;
          line-height: 1.65;
          max-width: 310px;
        }

        .footer-heading {
          font-size: 1rem;
          font-weight: 700;
          color: #FFFFFF;
          margin-bottom: 16px;
          letter-spacing: 0.02em;
        }

        .footer-list {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .footer-list a,
        .footer-list li {
          color: #D1D5DB;
          font-size: 0.92rem;
          transition: var(--transition);
        }

        .footer-list a:hover {
          color: #FBBF24;
          padding-left: 4px;
        }

        .footer-bottom {
          border-top: 1px solid rgba(255, 255, 255, 0.14);
          padding: 20px 0;
          display: flex;
          align-items: center;
          justify-content: space-between;
          font-size: 0.88rem;
          color: #9CA3AF;
          flex-wrap: wrap;
          gap: 12px;
        }

        @media (max-width: 900px) {
          .footer-grid {
            grid-template-columns: 1fr 1fr;
          }
        }

        @media (max-width: 540px) {
          .footer-grid {
            grid-template-columns: 1fr;
            gap: 28px;
          }
        }
      `}</style>

      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="footer-brand">
              <span>🐾</span>
              <span>ZooMarket</span>
            </div>
            <p className="footer-desc">
              Uy hayvonlaringiz salomatligi va baxti uchun tabiiy ozuqalar,
              qulay aksessuarlar va professional parvarish mahsulotlari do'koni.
            </p>
          </div>

          <div>
            <h4 className="footer-heading">Navigation</h4>
            <ul className="footer-list">
              <li>
                <Link to="/">Home</Link>
              </li>
              <li>
                <Link to="/products">Products</Link>
              </li>
              <li>
                <Link to="/about">About Us</Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="footer-heading">Categories</h4>
            <ul className="footer-list">
              <li>
                <Link to="/products?category=Dogs">Dogs</Link>
              </li>
              <li>
                <Link to="/products?category=Cats">Cats</Link>
              </li>
              <li>
                <Link to="/products?category=Birds">Birds</Link>
              </li>
              <li>
                <Link to="/products?category=Fish">Fish</Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="footer-heading">Contact Info</h4>
            <ul className="footer-list">
              <li>📍 Toshkent sh., Amir Temur ko'chasi 45</li>
              <li>📞 +998 (90) 123-45-67</li>
              <li>🕒 Har kuni: 09:00 — 21:00</li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} ZooMarket Pet Shop. Barcha huquqlar himoyalangan.</span>
          <span>Made with care for happy pets 🐶🐱🐦🐠</span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;