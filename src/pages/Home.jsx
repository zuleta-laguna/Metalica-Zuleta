import "../App.css";
import logo from "../assets/Logo.png";
import heroImage from "../assets/FrontPage.png";
import CardProjects from "../components/CardProjects";

function Home() {
  const whatsappUrl =
    "https://wa.me/573197755386?text=Hola%2C%20quiero%20cotizar%20un%20proyecto%20con%20Met%C3%A1lica%20Zuleta.";

  return (
    <main className="landing-page">
      <section className="hero" id="inicio">
        <header className="site-header">
          <a
            className="brand"
            href="#inicio"
            aria-label="Metálica Zuleta, inicio"
          >
            <img src={logo} alt="" />
            <span>Metálica Zuleta</span>
          </a>
          <a
            className="header-contact"
            href={whatsappUrl}
            target="_blank"
            rel="noreferrer noopener"
          >
            Contactar <span aria-hidden="true">↗</span>
          </a>
        </header>
        <div className="hero-content">
          <div className="hero-copy">
            <p className="eyebrow eyebrow-dark">Taller metalmecánico</p>
            <h1>
              Metálica
              <br />
              Zuleta
            </h1>
            <p className="hero-description">
              Fabricación en metal para proyectos a medida.
            </p>
            <a className="button button-orange" href="#proyectos">
              Conoce nuestros proyectos <span aria-hidden="true">↗</span>
            </a>
          </div>
          <div className="hero-image-wrap">
            <img
              src={heroImage}
              alt="Artesano soldando una estructura metálica"
            />
            <span className="image-caption">01 / Taller Metálica Zuleta</span>
          </div>
        </div>
      </section>

      <section className="services-section" id="servicios">
        <div className="section-heading">
          <p className="eyebrow">01 / Servicios</p>
          <h2>Qué hacemos</h2>
        </div>
        <div className="service-grid">
          <article className="service-item">
            <span className="item-number">01</span>
            <h3>Soldadura</h3>
            <p>Unión y reparación de piezas metálicas.</p>
          </article>
          <article className="service-item">
            <span className="item-number">02</span>
            <h3>Estructuras metálicas</h3>
            <p>Fabricación de estructuras en metal para cualquier necesidad.</p>
          </article>
          <article className="service-item">
            <span className="item-number">03</span>
            <h3>Muebles a medida</h3>
            <p>Mesas, estantes y otros muebles hechos para cada espacio.</p>
          </article>
        </div>
      </section>

      <section className="projects-section" id="proyectos">
        <div className="section-heading projects-heading">
          <p className="eyebrow">02 / Proyectos</p>
          <h2>Mesas a medida</h2>
          <p className="section-intro">
            Diseñamos muebles metálicos que se adaptan a cada espacio.
          </p>
        </div>
        <div className="ProjectsCreated">
          <CardProjects />
        </div>
      </section>

      <section className="contact-cta">
        <div>
          <p className="eyebrow">03 / Hablemos</p>
          <h2>Hablemos de tu proyecto</h2>
          <p>Cuéntanos qué necesitas y lo hacemos realidad.</p>
        </div>
        <a
          className="button button-dark"
          href={whatsappUrl}
          target="_blank"
          rel="noreferrer noopener"
        >
          Solicitar presupuesto <span aria-hidden="true">↗</span>
        </a>
      </section>

      <footer className="site-footer">
        <a className="footer-brand" href="#inicio">
          Metálica Zuleta
        </a>
        <a href="mailto:zuletametalica@gmail.com">zuletametalica@gmail.com</a>
        <p>Taller metalmecánico</p>
      </footer>
    </main>
  );
}

export default Home;
