import { Link } from 'react-router-dom';
import AnimalCard from '../components/AnimalCard';
import { PRODUCTS_DATA } from './Animal';

function Home({ onAddToCart }) {
  const popularProducts = PRODUCTS_DATA.slice(0, 4);

  return (
    <div className="home-page animate-fade-up">
      <style>{`
        /* Hero Section */
        .hero-section {
          padding: 56px 0 64px;
          border-bottom: 1.5px solid var(--border-color);
          background-color: var(--bg-main);
        }

        .hero-grid {
          display: grid;
          grid-template-columns: 1.1fr 0.9fr;
          gap: 48px;
          align-items: center;
        }

        .hero-tag {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background-color: var(--bg-surface);
          border: 1.5px solid var(--border-color);
          color: var(--primary);
          font-weight: 700;
          font-size: 0.86rem;
          padding: 7px 14px;
          border-radius: 999px;
          margin-bottom: 20px;
        }

        .hero-title {
          font-size: clamp(2.2rem, 4.2vw, 3.4rem);
          font-weight: 800;
          line-height: 1.14;
          color: var(--primary);
          letter-spacing: -0.025em;
          margin-bottom: 18px;
        }

        .hero-title span {
          color: var(--accent);
        }

        .hero-subtitle {
          font-size: 1.08rem;
          color: var(--text-muted);
          max-width: 540px;
          margin-bottom: 30px;
          line-height: 1.7;
        }

        .hero-cta-group {
          display: flex;
          align-items: center;
          gap: 14px;
          flex-wrap: wrap;
        }

        .btn-primary-solid {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          background-color: var(--primary);
          color: #FFFFFF;
          border: 2px solid var(--primary);
          padding: 14px 28px;
          border-radius: var(--radius-sm);
          font-weight: 700;
          font-size: 1rem;
          transition: var(--transition);
        }

        .btn-primary-solid:hover {
          background-color: var(--accent);
          border-color: var(--accent);
          transform: translateY(-2px);
        }

        .btn-outline-solid {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          background-color: var(--bg-surface);
          color: var(--primary);
          border: 2px solid var(--border-color);
          padding: 14px 26px;
          border-radius: var(--radius-sm);
          font-weight: 700;
          font-size: 1rem;
          transition: var(--transition);
        }

        .btn-outline-solid:hover {
          border-color: var(--primary);
          background-color: var(--bg-secondary);
        }

        .hero-visual-card {
          position: relative;
          background-color: var(--bg-surface);
          border: 2px solid var(--border-color);
          border-radius: var(--radius-lg);
          padding: 14px;
        }

        .hero-visual-card img {
          width: 100%;
          height: 410px;
          object-fit: cover;
          border-radius: 14px;
        }

        .hero-floating-stat {
          position: absolute;
          bottom: 28px;
          left: 28px;
          background-color: var(--bg-surface);
          border: 1.5px solid var(--border-color);
          padding: 12px 18px;
          border-radius: var(--radius-md);
          display: flex;
          align-items: center;
          gap: 12px;
        }

        /* Quick Intro Strip */
        .intro-strip {
          padding: 56px 0;
        }

        .intro-box {
          background-color: var(--bg-surface);
          border: 1.5px solid var(--border-color);
          border-radius: var(--radius-lg);
          padding: 36px 40px;
          display: grid;
          grid-template-columns: 1.2fr 1fr;
          gap: 36px;
          align-items: center;
        }

        .section-kicker {
          font-size: 0.84rem;
          font-weight: 800;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          color: var(--accent);
          margin-bottom: 8px;
        }

        .section-heading {
          font-size: clamp(1.65rem, 3vw, 2.2rem);
          font-weight: 800;
          color: var(--primary);
          line-height: 1.22;
          margin-bottom: 14px;
        }

        .intro-metrics {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 16px;
        }

        .metric-tile {
          background-color: var(--bg-main);
          border: 1.5px solid var(--border-color);
          border-radius: var(--radius-md);
          padding: 18px;
        }

        .metric-number {
          font-size: 1.5rem;
          font-weight: 800;
          color: var(--primary);
        }

        .metric-label {
          font-size: 0.88rem;
          color: var(--text-muted);
          margin-top: 2px;
        }

        /* Popular Products */
        .popular-section {
          padding: 16px 0 40px;
        }

        .section-top-bar {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 20px;
          margin-bottom: 32px;
          flex-wrap: wrap;
        }

        .popular-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 24px;
        }

        .cta-banner {
          margin-top: 56px;
          background-color: var(--bg-secondary);
          border: 1.5px solid var(--border-color);
          border-radius: var(--radius-lg);
          padding: 36px 40px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 24px;
          flex-wrap: wrap;
        }

        @media (max-width: 1024px) {
          .popular-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 860px) {
          .hero-grid,
          .intro-box {
            grid-template-columns: 1fr;
          }

          .hero-visual-card img {
            height: 320px;
          }
        }

        @media (max-width: 560px) {
          .popular-grid {
            grid-template-columns: 1fr;
          }

          .intro-box,
          .cta-banner {
            padding: 24px;
          }
        }
      `}</style>

      {/* Hero Section */}
      <section className="hero-section">
        <div className="container hero-grid">
          <div>
            <div className="hero-tag">
              <span>🌿</span>
              <span>100% Natural & Vet-Approved Pet Care</span>
            </div>
            <h1 className="hero-title">
              Everything Your Best Friend Needs to <span>Thrive</span>
            </h1>
            <p className="hero-subtitle">
              ZooMarket — itlar, mushuklar, qushlar va akvarium baliqlari uchun
              sifatli ozuqalar, qulay yotoqlar va xavfsiz o'yinchoqlarning
              zamonaviy onlayn do'koni.
            </p>
            <div className="hero-cta-group">
              <Link to="/products" className="btn-primary-solid">
                <span>Shop Now</span>
                <span>→</span>
              </Link>
              <Link to="/about" className="btn-outline-solid">
                Biz haqimizda
              </Link>
            </div>
          </div>

          <div className="hero-visual-card">
            <img
              src="https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&w=1000&q=80"
              alt="Happy dog at ZooMarket"
            />
            <div className="hero-floating-stat">
              <span style={{ fontSize: '1.7rem' }}>🏆</span>
              <div>
                <div style={{ fontWeight: 800, color: 'var(--primary)' }}>
                  4.9 / 5.0 Reyting
                </div>
                <div style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
                  2,500+ mamnun mijozlar
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Zoomagazin haqida qisqacha ma'lumot */}
      <section className="intro-strip">
        <div className="container">
          <div className="intro-box">
            <div>
              <div className="section-kicker">Welcome to ZooMarket</div>
              <h2 className="section-heading">
                Uy hayvonlariga mehr va professional g'amxo'rlik
              </h2>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.98rem' }}>
                Biz har bir mahsulotni veterinariya shifokorlari tavsiyasi
                asosida saralaymiz. Do'konimizda kundalik vitaminlarga boy
                yemlardan tortib, ekologik toza aksessuarlargacha barchasini
                topishingiz mumkin.
              </p>
            </div>

            <div className="intro-metrics">
              <div className="metric-tile">
                <div className="metric-number">450+</div>
                <div className="metric-label">Sertifikatlangan mahsulotlar</div>
              </div>
              <div className="metric-tile">
                <div className="metric-number">4 ta</div>
                <div className="metric-label">Asosiy hayvon toifalari</div>
              </div>
              <div className="metric-tile">
                <div className="metric-number">2 soat</div>
                <div className="metric-label">Shahar bo'ylab tezkor yetkazish</div>
              </div>
              <div className="metric-tile">
                <div className="metric-number">100%</div>
                <div className="metric-label">Tabiiy va xavfsiz tarkib</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mashhur mahsulotlar */}
      <section className="popular-section">
        <div className="container">
          <div className="section-top-bar">
            <div>
              <div className="section-kicker">Bestsellers</div>
              <h2 className="section-heading" style={{ marginBottom: 0 }}>
                Mashhur mahsulotlar
              </h2>
            </div>

            <Link to="/products" className="btn-outline-solid">
              Barcha mahsulotlar →
            </Link>
          </div>

          <div className="popular-grid">
            {popularProducts.map((product) => (
              <AnimalCard
                key={product.id}
                product={product}
                onAddToCart={onAddToCart}
              />
            ))}
          </div>

          <div className="cta-banner">
            <div>
              <h3
                style={{
                  fontSize: '1.35rem',
                  fontWeight: 800,
                  color: 'var(--primary)',
                  marginBottom: '6px',
                }}
              >
                Barcha kategoriyalar bo'yicha katalogni ko'ring
              </h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.96rem' }}>
                Dogs, Cats, Birds va Fish bo'limlarida maxsus takliflar sizni
                kutmoqda.
              </p>
            </div>
            <Link to="/products" className="btn-primary-solid">
              Shop Now
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;