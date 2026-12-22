import './App.css'

function App() {
  return (
    <main className="page-shell">
      <header className="topbar">
        <a className="brand" href="#" aria-label="UPATECO inicio">
          <span className="brand-mark">U</span>
          <span>
            <strong>UPATECO</strong>
            <small>Universidad</small>
          </span>
        </a>
        <a
          className="map-link"
          href="https://www.google.com/maps/search/?api=1&query=Universidad+UPATECO"
          target="_blank"
          rel="noreferrer"
        >
          Abrir en Google Maps
          <span aria-hidden="true">↗</span>
        </a>
      </header>

      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">Nuestra ubicación</p>
          <h1>Encontranos en <span>UPATECO</span></h1>
          <p className="intro">
            Explorá la ubicación de la Universidad UPATECO y planificá tu visita.
          </p>
        </div>

        <div className="map-card">
          <div className="map-heading">
            <div className="location-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M12 21s7-6.2 7-12A7 7 0 1 0 5 9c0 5.8 7 12 7 12Z" />
                <circle cx="12" cy="9" r="2.5" />
              </svg>
            </div>
            <div>
              <h2>Universidad UPATECO</h2>
              <p>Ubicación principal</p>
            </div>
          </div>

          <div className="map-frame">
            <iframe
              title="Mapa de Universidad UPATECO"
              src="https://www.google.com/maps?q=Universidad+UPATECO&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </section>
    </main>
  )
}

export default App
