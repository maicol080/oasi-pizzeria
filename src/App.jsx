import "./App.css";
import { FaFacebookF, FaInstagram } from "react-icons/fa";
import { PiLeafFill } from "react-icons/pi";

function App() {
  return (
    <div className="page">
      {/* HERO + NAVBAR */}
      <section className="hero-wrapper">
        <header className="navbar">
          <div className="logo">Oasi Pizzeria</div>

          <nav className="nav-links">
            <a href="#">Home</a>
            <a href="#story">Storia</a>
            <a href="#gallery">Foto</a>
            <a href="#contact">Contatti</a>
          </nav>

          <a className="cta" href="tel:+39XXXXXXXXXX">
            Prenota
          </a>
        </header>

        <div className="hero">
          <div className="hero-content">
            <p className="hero-subtitle">Dal 2010</p>

            <h1>Oasi Pizzeria</h1>

            <div className="leaf">
              <PiLeafFill />
            </div>

            <p className="hero-text">
              Pizza cotta nel forno a legna, ingredienti selezionati e la
              semplicità della tradizione italiana.
            </p>

            <a href="tel:+39XXXXXXXXXX" className="hero-button">
              Prenota un tavolo
            </a>
          </div>
        </div>
      </section>

      {/* STORIA */}
      <section id="story" className="story-section">
        <div className="container">

          <span className="section-mini-title">
            La nostra storia
          </span>

          <h2>Tradizione, semplicità e qualità.</h2>

          <p>
            Oasi Pizzeria nasce dalla voglia di offrire una pizza autentica,
            preparata ogni giorno con ingredienti freschi e cotta nel forno a
            legna.
          </p>

          <p>
            Da oltre quattordici anni accogliamo famiglie, amici e clienti con
            la stessa passione, mantenendo prezzi accessibili e un'atmosfera
            familiare.
          </p>
        </div>
      </section>

      {/* GALLERY */}
      <section id="gallery" className="gallery-section">
        <div className="container">

          <div className="gallery">
            <div
              className="gallery-item"
              style={{
                backgroundImage:
                  "url('https://images.unsplash.com/photo-1513104890138-7c749659a591')",
              }}
            />

            <div
              className="gallery-item"
              style={{
                backgroundImage:
                  "url('https://images.unsplash.com/photo-1604382355076-af4b0eb60143')",
              }}
            />

            <div
              className="gallery-item"
              style={{
                backgroundImage:
                  "url('https://images.unsplash.com/photo-1541745537411-b8046dc6d66c')",
              }}
            />
          </div>

        </div>
      </section>

      {/* CONTATTI */}
      <section id="contact" className="contact-section">
        <div className="container contact-grid">

          <div className="map">
            <iframe
              title="Mappa Oasi Pizzeria"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4701.835784694015!2d8.880895249948486!3d45.51554811194352!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4786f251228ee44d%3A0x37c8079ffc94e1c8!2sOASI!5e0!3m2!1sit!2sit!4v1782910957944!5m2!1sit!2sit"
              loading="lazy"
            ></iframe>
          </div>

          <div className="contact-info">

            <span className="section-mini-title">
              Contatti
            </span>

            <h2>Vieni a trovarci</h2>

            <div className="contact-card">
              <h4>Telefono</h4>
              <p>+39 XXX XXX XXXX</p>
            </div>

            <div className="contact-card">
              <h4>Indirizzo</h4>
              <p>Furato (Inveruno)</p>
            </div>

            <div className="contact-card">
              <h4>Orari</h4>

              <p>Tutti i giorni</p>
              <p>11:30 – 14:30</p>
              <p>18:00 – 22:30</p>
            </div>

          </div>

        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">

        <div className="socials">
          <a href="#">
            <FaFacebookF />
          </a>

          <a href="#">
            <FaInstagram />
          </a>
        </div>

        <p>
          © {new Date().getFullYear()} Oasi Pizzeria. Tutti i diritti riservati.
        </p>

      </footer>
    </div>
  );
}

export default App;