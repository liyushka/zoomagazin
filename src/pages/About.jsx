import { Link } from 'react-router-dom';

function About() {
  const services = [
    {
      icon: '🥗',
      title: 'Individual Ozuqa Tanlash',
      desc: "Har bir uy hayvonining zoti, yoshi va sog'lig'iga mos parhez va vitaminlar bo'yicha bepul maslahat beramiz.",
    },
    {
      icon: '✂️',
      title: 'Grooming & Parvarish',
      desc: "It va mushuklar uchun gigiyenik cho'miltirish, jun tarash va tirnoq olish bo'yicha professional xizmatlar.",
    },
    {
      icon: '🚚',
      title: 'Tezkor Yetkazib Berish',
      desc: "Buyurtmalaringizni shahar bo'ylab 2 soat ichida eshigingizgacha xavfsiz yetkazib beramiz.",
    },
    {
      icon: '🐠',
      title: 'Akvarium Jihozlash',
      desc: "Yangi akvarium o'rnatish, filtr tizimini sozlash va baliqlar uchun sog'lom ekotizim yaratishda yordam beramiz.",
    },
  ];

  const reasons = [
    {
      number: '01',
      title: '100% Original va Sertifikatlangan',
      desc: "Faqat rasmiy yetkazib beruvchilardan olingan, muddati va sifati kafolatlangan brend mahsulotlarini taklif etamiz.",
    },
    {
      number: '02',
      title: 'Veterinarlar Nazoratida',
      desc: "Katalogimizdagi barcha yem va qo'shimchalar tajribali veterinariya mutaxassislari tomonidan tasdiqlangan.",
    },
    {
      number: '03',
      title: 'Hamyonbop Narxlar va Bonuslar',
      desc: "Doimiy mijozlarimiz uchun chegirmalar, to'plamlar uchun maxsus narxlar va sodiqlik tizimi mavjud.",
    },
    {
      number: '04',
      title: 'Har Bir Hayvonga Mehr',
      desc: "Biz shunchaki do'kon emasmiz — biz hayvonsevarlar hamjamiyati bo'lib, do'stingizning uzoq va baxtli umr ko'rishini xohlaymiz.",
    },
  ];

  return (
    <div className="about-page animate-fade-up">
      <style>{`
        .about-hero {
          background-color: var(--bg-surface);
          border-bottom: 1.5px solid var(--border-color);
          padding: 56px 0;
        }

        .about-hero-grid {
          display: grid;
          grid-template-columns: 1.1fr 0.9fr;
          gap: 44px;
          align-items: center;
        }

        .about-badge {
          display: inline-block;
          background-color: var(--bg-secondary);
          border: 1.5px solid var(--border-color);
          color: var(--primary);
          padding: 6px 14px;
          border-radius: 999px;
          font-size: 0.85rem;
          font-weight: 700;
          margin-bottom: 16px;
        }

        .about-title {
          font-size: clamp(2rem, 3.8vw, 3rem);
          font-weight: 800;
          color: var(--primary);
          line-height: 1.18;
          margin-bottom: 18px;
        }

        .about-lead {
          color: var(--text-muted);
          font-size: 1.05rem;
          line-height: 1.75;
          margin-bottom: 24px;
        }

        .about-photo-frame {
          background-color: var(--bg-main);
          border: 2px solid var(--border-color);
          border-radius: var(--radius-lg);
          padding: 14px;
        }

        .about-photo-frame img {
          width: 100%;
          height: 360px;
          object-fit: cover;
          border-radius: 14px;
        }

        /* Mission & Services */
        .about-section {
          padding: 60px 0 20px;
        }

        .mission-banner {
          background-color: var(--primary);
          color: #FFFFFF;
          border-radius: var(--radius-lg);
          padding: 40px 44px;
          margin-bottom: 56px;
          display: grid;
          grid-template-columns: 1fr 1.4fr;
          gap: 32px;
          align-items: center;
        }

        .services-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 22px;
          margin-top: 28px;
        }

        .service-card {
          background-color: var(--bg-surface);
          border: 1.5px solid var(--border-color);
          border-radius: var(--radius-md);
          padding: 24px;
          transition: var(--transition);
        }

        .service-card:hover {
          transform: translateY(-4px);
          border-color: var(--primary);
        }

        .service-icon-box {
          width: 48px;
          height: 48px;
          background-color: var(--bg-secondary);
          border: 1.5px solid var(--border-color);
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.5rem;
          margin-bottom: 16px;
        }

        .service-card h3 {
          font-size: 1.08rem;
          font-weight: 700;
          color: var(--primary);
          margin-bottom: 8px;
        }

        .service-card p {
          font-size: 0.92rem;
          color: var(--text-muted);
          line-height: 1.6;
        }

        /* Why Choose Us */
        .why-section {
          padding: 56px 0 20px;
        }

        .why-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 24px;
          margin-top: 28px;
        }

        .why-card {
          background-color: var(--bg-surface);
          border: 1.5px solid var(--border-color);
          border-radius: var(--radius-md);
          padding: 28px;
          display: flex;
          gap: 20px;
          align-items: flex-start;
          transition: var(--transition);
        }

        .why-card:hover {
          border-color: var(--accent);
        }

        .why-num {
          font-size: 1.2rem;
          font-weight: 800;
          color: var(--accent);
          background-color: var(--bg-main);
          border: 1.5px solid var(--border-color);
          padding: 8px 13px;
          border-radius: 10px;
        }

        .about-bottom-cta {
          margin-top: 56px;
          background-color: var(--bg-surface);
          border: 1.5px solid var(--border-color);
          border-radius: var(--radius-lg);
          padding: 36px 40px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 24px;
          flex-wrap: wrap;
        }

        .about-shop-link {
          background-color: var(--primary);
          color: #FFFFFF;
          padding: 14px 28px;
          border-radius: var(--radius-sm);
          font-weight: 700;
          transition: var(--transition);
        }

        .about-shop-link:hover {
          background-color: var(--accent);
        }

        @media (max-width: 980px) {
          .services-grid {
            grid-template-columns: repeat(2, 1fr);
          }

          .about-hero-grid,
          .mission-banner {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 640px) {
          .services-grid,
          .why-grid {
            grid-template-columns: 1fr;
          }

          .mission-banner,
          .about-bottom-cta {
            padding: 26px;
          }
        }
      `}</style>

      {/* About Header */}
      <section className="about-hero">
        <div className="container about-hero-grid">
          <div>
            <span className="about-badge">🐾 About ZooMarket</span>
            <h1 className="about-title">
              Uy hayvonlari uchun ishonchli va zamonaviy ekotizim
            </h1>
            <p className="about-lead">
              ZooMarket 2021-yilda uy hayvonlari egalariga sifatli, tabiiy va
              tekshirilgan mahsulotlarni qulay narxlarda yetkazib berish
              maqsadida tashkil etilgan. Bugungi kunda minglab oilalar o'z
              to'rt oyoqli va qanotli do'stlari uchun aynan bizni tanlaydi.
            </p>
            <div style={{ display: 'flex', gap: '24px', flexWrap: 'wrap' }}>
              <div>
                <div
                  style={{
                    fontSize: '1.6rem',
                    fontWeight: 800,
                    color: 'var(--primary)',
                  }}
                >
                  5+ yil
                </div>
                <div style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>
                  Bozordagi tajriba
                </div>
              </div>
              <div>
                <div
                  style={{
                    fontSize: '1.6rem',
                    fontWeight: 800,
                    color: 'var(--primary)',
                  }}
                >
                  30+ brend
                </div>
                <div style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>
                  Rasmiy hamkorlar
                </div>
              </div>
            </div>
          </div>

          <div className="about-photo-frame">
            <img
              src="https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=1000&q=80"
              alt="Dogs running happily together"
            />
          </div>
        </div>
      </section>

      {/* Mission & Services */}
      <section className="about-section container">
        <div className="mission-banner">
          <div>
            <div
              style={{
                color: '#FBBF24',
                fontWeight: 800,
                fontSize: '0.85rem',
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                marginBottom: '8px',
              }}
            >
              Our Mission
            </div>
            <h2 style={{ fontSize: '1.85rem', fontWeight: 800, lineHeight: 1.25 }}>
              Bizning maqsadimiz
            </h2>
          </div>
          <p style={{ color: '#E5E7EB', fontSize: '1.02rem', lineHeight: 1.7 }}>
            Har bir uy hayvonining sog'lom o'sishi, to'g'ri ovqatlanishi va
            xavfsiz muhitda yashashi uchun egalariga eng yaxshi mahsulotlar hamda
            bilimlarni taqdim etish — bizning asosiy vazifamizdir.
          </p>
        </div>

        <div>
          <div
            style={{
              color: 'var(--accent)',
              fontWeight: 800,
              fontSize: '0.85rem',
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
              marginBottom: '6px',
            }}
          >
            What We Offer
          </div>
          <h2
            style={{
              fontSize: '2rem',
              fontWeight: 800,
              color: 'var(--primary)',
            }}
          >
            Bizning xizmatlarimiz
          </h2>

          <div className="services-grid">
            {services.map((service) => (
              <div key={service.title} className="service-card">
                <div className="service-icon-box">{service.icon}</div>
                <h3>{service.title}</h3>
                <p>{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="why-section container">
        <div
          style={{
            color: 'var(--accent)',
            fontWeight: 800,
            fontSize: '0.85rem',
            textTransform: 'uppercase',
            letterSpacing: '0.08em',
            marginBottom: '6px',
          }}
        >
          Our Advantages
        </div>
        <h2
          style={{
            fontSize: '2rem',
            fontWeight: 800,
            color: 'var(--primary)',
          }}
        >
          Nima uchun bizni tanlash kerak?
        </h2>

        <div className="why-grid">
          {reasons.map((reason) => (
            <div key={reason.number} className="why-card">
              <span className="why-num">{reason.number}</span>
              <div>
                <h3
                  style={{
                    fontSize: '1.12rem',
                    fontWeight: 700,
                    color: 'var(--primary)',
                    marginBottom: '6px',
                  }}
                >
                  {reason.title}
                </h3>
                <p
                  style={{
                    fontSize: '0.94rem',
                    color: 'var(--text-muted)',
                    lineHeight: 1.6,
                  }}
                >
                  {reason.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="about-bottom-cta">
          <div>
            <h3
              style={{
                fontSize: '1.35rem',
                fontWeight: 800,
                color: 'var(--primary)',
                marginBottom: '4px',
              }}
            >
              Do'stingizni xursand qilishga tayyormisiz?
            </h3>
            <p style={{ color: 'var(--text-muted)' }}>
              Katalogimizga o'ting va kerakli mahsulotlarni hoziroq tanlang.
            </p>
          </div>
          <Link to="/products" className="about-shop-link">
            Katalogga o'tish →
          </Link>
        </div>
      </section>
    </div>
  );
}

export default About;