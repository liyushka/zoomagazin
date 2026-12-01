import { useState } from 'react';

function AnimalCard({ product, onAddToCart }) {
  const [added, setAdded] = useState(false);
  const [imgSrc, setImgSrc] = useState(product.image);

  const handleAdd = () => {
    if (onAddToCart) {
      onAddToCart(product);
    }
    setAdded(true);
    setTimeout(() => {
      setAdded(false);
    }, 1100);
  };

  return (
    <article className="animal-card">
      <style>{`
        .animal-card {
          background-color: var(--bg-surface);
          border: 1.5px solid var(--border-color);
          border-radius: var(--radius-md);
          overflow: hidden;
          display: flex;
          flex-direction: column;
          transition: var(--transition);
        }

        .animal-card:hover {
          transform: translateY(-5px);
          border-color: var(--primary);
        }

        .card-media {
          position: relative;
          width: 100%;
          height: 220px;
          background-color: var(--bg-secondary);
          overflow: hidden;
          border-bottom: 1.5px solid var(--border-color);
        }

        .card-media img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.4s ease;
        }

        .animal-card:hover .card-media img {
          transform: scale(1.05);
        }

        .card-category-pill {
          position: absolute;
          top: 12px;
          left: 12px;
          background-color: var(--bg-surface);
          color: var(--primary);
          border: 1.5px solid var(--border-color);
          padding: 4px 12px;
          border-radius: 999px;
          font-size: 0.78rem;
          font-weight: 700;
          letter-spacing: 0.02em;
        }

        .card-rating-pill {
          position: absolute;
          top: 12px;
          right: 12px;
          background-color: var(--primary);
          color: #FFFFFF;
          padding: 4px 10px;
          border-radius: 999px;
          font-size: 0.78rem;
          font-weight: 700;
        }

        .card-body {
          padding: 18px 20px 20px;
          display: flex;
          flex-direction: column;
          flex: 1;
        }

        .card-title {
          font-size: 1.1rem;
          font-weight: 700;
          color: var(--text-main);
          margin-bottom: 8px;
          line-height: 1.35;
        }

        .card-description {
          font-size: 0.9rem;
          color: var(--text-muted);
          margin-bottom: 18px;
          flex: 1;
        }

        .card-footer-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          padding-top: 14px;
          border-top: 1px solid var(--border-color);
        }

        .card-price {
          font-size: 1.25rem;
          font-weight: 800;
          color: var(--primary);
        }

        .add-cart-btn {
          background-color: var(--primary);
          color: #FFFFFF;
          border: 1.5px solid var(--primary);
          padding: 9px 16px;
          border-radius: var(--radius-sm);
          font-size: 0.88rem;
          font-weight: 700;
          transition: var(--transition);
        }

        .add-cart-btn:hover {
          background-color: var(--accent);
          border-color: var(--accent);
        }

        .add-cart-btn.is-added {
          background-color: #15803D;
          border-color: #15803D;
        }
      `}</style>

      <div className="card-media">
        <img
          src={imgSrc}
          alt={product.name}
          loading="lazy"
          onError={() =>
            setImgSrc(
              'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&w=800&q=80'
            )
          }
        />
        <span className="card-category-pill">{product.category}</span>
        {product.rating && (
          <span className="card-rating-pill">★ {product.rating}</span>
        )}
      </div>

      <div className="card-body">
        <h3 className="card-title">{product.name}</h3>
        <p className="card-description">{product.description}</p>

        <div className="card-footer-row">
          <span className="card-price">${product.price.toFixed(2)}</span>
          <button
            type="button"
            className={`add-cart-btn ${added ? 'is-added' : ''}`}
            onClick={handleAdd}
          >
            {added ? '✓ Added' : 'Add to Cart'}
          </button>
        </div>
      </div>
    </article>
  );
}

export default AnimalCard;