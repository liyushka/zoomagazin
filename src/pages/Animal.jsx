import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import AnimalCard from '../components/AnimalCard';

export const PRODUCTS_DATA = [
  {
    id: 1,
    name: 'Holistic Salmon & Rice Dog Food',
    category: 'Dogs',
    price: 34.99,
    rating: '4.9',
    description:
      "Katta va o'rta zotli itlar uchun Omega-3 va tabiiy oqsillarga boy muvozanatli quruq ozuqa.",
    image:
      'https://images.unsplash.com/photo-1589924691995-400dc9ecc119?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 2,
    name: 'Multi-Level Sisal Cat Tree Tower',
    category: 'Cats',
    price: 68.5,
    rating: '4.8',
    description:
      "Mushuklar tirnoq charxlashi va dam olishi uchun tabiiy sizal arqonli ko'p qavatli o'yin uyasi.",
    image:
      'https://images.unsplash.com/photo-1545249390-6bdfa286032f?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 3,
    name: 'Brass-Finish Spacious Bird Aviary',
    category: 'Birds',
    price: 54.0,
    rating: '4.9',
    description:
      "To'tiqush va kanareykalar uchun keng, oson tozalanadigan taglikli zamonaviy qafas.",
    image:
      'https://images.unsplash.com/photo-1552728089-57bdde30beb3?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 4,
    name: 'Rimless Glass LED Aquarium Kit',
    category: 'Fish',
    price: 89.0,
    rating: '4.9',
    description:
      "Shovqinsiz filtr va kunduzgi LED yoritgich bilan jihozlangan 45 litrli shaffof akvarium.",
    image:
      'https://images.unsplash.com/photo-1522069169874-c58ec4b76be5?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 5,
    name: 'Orthopedic Memory Foam Dog Bed',
    category: 'Dogs',
    price: 46.0,
    rating: '4.8',
    description:
      "Bo'g'imlarni qo'llab-quvvatlovchi yumshoq va yuviladigan g'ilofli qulay it yotoqchasi.",
    image:
      'https://images.unsplash.com/photo-1541599540903-216a46ca1dc0?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 6,
    name: 'Braided Cotton Rope & Collar Set',
    category: 'Dogs',
    price: 19.5,
    rating: '4.7',
    description:
      "Sayr va faol o'yinlar uchun mustahkam paxta arqon va yumshoq bo'yinbog' to'plami.",
    image:
      'https://images.unsplash.com/photo-1576201836106-db1758fd1c97?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 7,
    name: 'Grain-Free Chicken & Tuna Cat Feast',
    category: 'Cats',
    price: 27.99,
    rating: '4.9',
    description:
      "Donsiz, taurin va vitaminlar bilan boyitilgan mazali tabiiy mushuk ozuqasi.",
    image:
      'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 8,
    name: 'Interactive Feather Teaser Wand',
    category: 'Cats',
    price: 12.99,
    rating: '4.7',
    description:
      "Mushuklarning ovchilik instinktini rivojlantiruvchi tabiiy patli interaktiv o'yinchoq.",
    image:
      'https://images.unsplash.com/photo-1574158622682-e40e69881006?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 9,
    name: 'Tropical Fruit & Millet Bird Mix',
    category: 'Birds',
    price: 15.5,
    rating: '4.8',
    description:
      "Quritilgan tropik mevalar va saralangan donlardan tayyorlangan vitaminli qush yemi.",
    image:
      'https://images.unsplash.com/photo-1444464666168-49d633b86797?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 10,
    name: 'Natural Hardwood Bird Perch Swing',
    category: 'Birds',
    price: 14.0,
    rating: '4.6',
    description:
      "Qafas ichida qushlarning harakatlanishi va o'ynashi uchun ekologik yog'och arg'imchoq.",
    image:
      'https://images.unsplash.com/photo-1522926193341-e9ffd686c60f?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 11,
    name: 'Color-Enhancing Tropical Fish Flakes',
    category: 'Fish',
    price: 11.99,
    rating: '4.8',
    description:
      "Suvni xiralashtirmaydigan va baliqlar rangini yorqinlashtiruvchi maxsus ozuqa.",
    image:
      'https://images.unsplash.com/photo-1524704654690-b56c05c78a00?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 12,
    name: 'Natural Aquascape Driftwood Decor',
    category: 'Fish',
    price: 24.5,
    rating: '4.9',
    description:
      "Akvarium muhitini tabiiy ko'rinishga keltiruvchi xavfsiz ishlov berilgan dekorativ daraxt ildizi.",
    image:
      'https://images.unsplash.com/photo-1535591273668-578e31182c4f?auto=format&fit=crop&w=800&q=80',
  },
];

const CATEGORIES = ['All', 'Dogs', 'Cats', 'Birds', 'Fish'];

function Animal({ onAddToCart }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get('category');

  const [selectedCategory, setSelectedCategory] = useState(
    CATEGORIES.includes(initialCategory) ? initialCategory : 'All'
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('default');

  useEffect(() => {
    const paramCat = searchParams.get('category');
    if (paramCat && CATEGORIES.includes(paramCat)) {
      setSelectedCategory(paramCat);
    }
  }, [searchParams]);

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
    if (category === 'All') {
      setSearchParams({});
    } else {
      setSearchParams({ category });
    }
  };

  const filteredProducts = PRODUCTS_DATA.filter((product) => {
    const matchesCategory =
      selectedCategory === 'All' || product.category === selectedCategory;
    const matchesSearch =
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  }).sort((a, b) => {
    if (sortBy === 'price-asc') return a.price - b.price;
    if (sortBy === 'price-desc') return b.price - a.price;
    return a.id - b.id;
  });

  const getCategoryCount = (cat) => {
    if (cat === 'All') return PRODUCTS_DATA.length;
    return PRODUCTS_DATA.filter((item) => item.category === cat).length;
  };

  return (
    <div className="products-page animate-fade-up">
      <style>{`
        .catalog-header {
          background-color: var(--bg-surface);
          border-bottom: 1.5px solid var(--border-color);
          padding: 44px 0;
        }

        .catalog-title {
          font-size: clamp(1.9rem, 3.5vw, 2.7rem);
          font-weight: 800;
          color: var(--primary);
          margin-bottom: 10px;
        }

        .catalog-subtitle {
          color: var(--text-muted);
          font-size: 1.02rem;
          max-width: 600px;
        }

        .filter-toolbar {
          margin: 32px 0 28px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 18px;
          flex-wrap: wrap;
        }

        .category-pills {
          display: flex;
          align-items: center;
          gap: 10px;
          flex-wrap: wrap;
        }

        .cat-pill-btn {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 10px 18px;
          border-radius: 999px;
          border: 1.5px solid var(--border-color);
          background-color: var(--bg-surface);
          color: var(--text-main);
          font-weight: 700;
          font-size: 0.92rem;
          transition: var(--transition);
        }

        .cat-pill-btn:hover {
          border-color: var(--primary);
        }

        .cat-pill-btn.active {
          background-color: var(--primary);
          color: #FFFFFF;
          border-color: var(--primary);
        }

        .cat-pill-count {
          font-size: 0.78rem;
          padding: 1px 7px;
          border-radius: 999px;
          background-color: rgba(0, 0, 0, 0.08);
        }

        .cat-pill-btn.active .cat-pill-count {
          background-color: rgba(255, 255, 255, 0.2);
          color: #FFFFFF;
        }

        .search-sort-group {
          display: flex;
          align-items: center;
          gap: 12px;
          flex-wrap: wrap;
        }

        .catalog-search-input,
        .catalog-sort-select {
          padding: 10px 14px;
          border-radius: var(--radius-sm);
          border: 1.5px solid var(--border-color);
          background-color: var(--bg-surface);
          color: var(--text-main);
          font-size: 0.92rem;
          font-family: inherit;
          outline: none;
          transition: var(--transition);
        }

        .catalog-search-input {
          min-width: 230px;
        }

        .catalog-search-input:focus,
        .catalog-sort-select:focus {
          border-color: var(--primary);
        }

        .products-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
        }

        .empty-filter-state {
          background-color: var(--bg-surface);
          border: 1.5px solid var(--border-color);
          border-radius: var(--radius-lg);
          padding: 56px 24px;
          text-align: center;
        }

        @media (max-width: 960px) {
          .products-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 600px) {
          .products-grid {
            grid-template-columns: 1fr;
          }

          .catalog-search-input {
            width: 100%;
          }
        }
      `}</style>

      <section className="catalog-header">
        <div className="container">
          <h1 className="catalog-title">Pet Products Catalog</h1>
          <p className="catalog-subtitle">
            Itlar, mushuklar, qushlar va akvarium baliqlari uchun eng sara
            mahsulotlarni kategoriya bo'yicha tanlang va savatchaga qo'shing.
          </p>
        </div>
      </section>

      <section className="container">
        <div className="filter-toolbar">
          <div className="category-pills" role="tablist" aria-label="Product Categories">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                className={`cat-pill-btn ${
                  selectedCategory === category ? 'active' : ''
                }`}
                onClick={() => handleCategoryChange(category)}
              >
                <span>{category}</span>
                <span className="cat-pill-count">
                  {getCategoryCount(category)}
                </span>
              </button>
            ))}
          </div>

          <div className="search-sort-group">
            <input
              type="text"
              className="catalog-search-input"
              placeholder="Mahsulot qidirish..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />

            <select
              className="catalog-sort-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              aria-label="Sort products"
            >
              <option value="default">Saralash: Standart</option>
              <option value="price-asc">Narx: Arzondan qimmatga</option>
              <option value="price-desc">Narx: Qimmatdan arzonga</option>
            </select>
          </div>
        </div>

        {filteredProducts.length > 0 ? (
          <div className="products-grid">
            {filteredProducts.map((product) => (
              <AnimalCard
                key={product.id}
                product={product}
                onAddToCart={onAddToCart}
              />
            ))}
          </div>
        ) : (
          <div className="empty-filter-state">
            <p style={{ fontSize: '2.2rem', marginBottom: '10px' }}>🔍</p>
            <h3 style={{ color: 'var(--primary)', marginBottom: '6px' }}>
              Hech qanday mahsulot topilmadi
            </h3>
            <p style={{ color: 'var(--text-muted)', marginBottom: '18px' }}>
              Qidiruv so'zini o'zgartiring yoki barcha kategoriyalarni ko'ring.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('All');
                setSearchQuery('');
                setSearchParams({});
              }}
              style={{
                backgroundColor: 'var(--primary)',
                color: '#FFFFFF',
                border: 'none',
                padding: '10px 22px',
                borderRadius: '8px',
                fontWeight: 700,
              }}
            >
              Filterni tozalash
            </button>
          </div>
        )}
      </section>
    </div>
  );
}

export default Animal;