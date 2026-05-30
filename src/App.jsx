const cars = [
  {
    name: "Ferrari SF90 Stradale",
    image:
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=1600&auto=format&fit=crop",
  },
  {
    name: "Ferrari Roma",
    image:
      "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?q=80&w=1600&auto=format&fit=crop",
  },
  {
    name: "Ferrari 296 GTB",
    image:
      "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?q=80&w=1600&auto=format&fit=crop",
  },
];

const drivers = [
  {
    name: "Charles Leclerc",
    role: "Scuderia Ferrari Driver",
  },
  {
    name: "Carlos Sainz",
    role: "Scuderia Ferrari Driver",
  },
];

function ButtonPrimary({ children }) {
  return <button className="button-primary">{children}</button>;
}

function Navbar() {
  return (
    <nav className="navbar" aria-label="Primary navigation">
      <div className="brand">FERRARI</div>

      <div className="nav-links">
        <span>Cars</span>
        <span>Racing</span>
        <span>Experience</span>
        <span>Store</span>
      </div>
    </nav>
  );
}

function Hero() {
  return (
    <section className="hero">
      <div className="hero-overlay" />
      <Navbar />

      <div className="hero-content">
        <div className="eyebrow">Scuderia Ferrari</div>

        <h1>
          The Art of
          <br />
          Speed.
        </h1>

        <p>
          Cinematic engineering crafted through Italian performance,
          aerodynamic innovation, and racing heritage.
        </p>

        <ButtonPrimary>Discover Ferrari</ButtonPrimary>
      </div>
    </section>
  );
}

function ModelsSection() {
  return (
    <section className="section section-dark">
      <div className="section-heading">
        <div className="eyebrow muted">Current Lineup</div>
        <h2>Ferrari Collection</h2>
      </div>

      <div className="model-grid">
        {cars.map((car) => (
          <article className="model-card" key={car.name}>
            <div className="model-image">
              <img src={car.image} alt={car.name} />
            </div>

            <div className="model-body">
              <h3>{car.name}</h3>
              <a href="/" onClick={(event) => event.preventDefault()}>
                {"Explore Model ->"}
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function StatsSection() {
  return (
    <section className="section stats-section">
      <div className="stats-grid">
        {[
          ["16", "Constructors Titles"],
          ["248", "Formula 1 Victories"],
          ["75+", "Years of Racing"],
        ].map((item) => (
          <div className="stat" key={item[1]}>
            <div className="stat-number">{item[0]}</div>
            <div className="stat-label">{item[1]}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

function EditorialSection() {
  return (
    <section className="section editorial-section">
      <div className="editorial-grid">
        <div className="editorial-image">
          <img
            src="https://images.unsplash.com/photo-1502161254066-6c74afbf07aa?q=80&w=1600&auto=format&fit=crop"
            alt="Ferrari detail"
          />
        </div>

        <div className="editorial-copy">
          <div className="eyebrow muted-dark">Editorial Story</div>

          <h2>
            Crafted Through
            <br />
            Emotion.
          </h2>

          <p>
            Ferrari is more than engineering. It is proportion, emotion,
            cinematic movement, and track-born identity refined into one
            automotive philosophy.
          </p>

          <ButtonPrimary>Read Story</ButtonPrimary>
        </div>
      </div>
    </section>
  );
}

function DriverSection() {
  return (
    <section className="section section-dark">
      <div className="section-heading">
        <div className="eyebrow muted">Formula 1 Team</div>
        <h2>Scuderia Drivers</h2>
      </div>

      <div className="driver-grid">
        {drivers.map((driver) => (
          <article className="driver-card" key={driver.name}>
            <div className="driver-avatar" />
            <h3>{driver.name}</h3>
            <p>{driver.role}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-grid">
        <div>
          <h4>Cars</h4>
          <div className="footer-links">
            <div>Sports Cars</div>
            <div>GT Series</div>
            <div>Limited Editions</div>
          </div>
        </div>

        <div>
          <h4>Racing</h4>
          <div className="footer-links">
            <div>Formula 1</div>
            <div>Scuderia</div>
            <div>Drivers</div>
          </div>
        </div>

        <div>
          <h4>Experience</h4>
          <div className="footer-links">
            <div>Dealers</div>
            <div>Events</div>
            <div>Ownership</div>
          </div>
        </div>
      </div>

      <div className="footer-bottom">(c) 2026 Ferrari. All Rights Reserved.</div>
    </footer>
  );
}

export default function App() {
  return (
    <div className="app">
      <Hero />
      <ModelsSection />
      <StatsSection />
      <EditorialSection />
      <DriverSection />
      <Footer />
    </div>
  );
}
