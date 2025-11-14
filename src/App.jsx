import "./styles.css";



function App() {
  return (
    <>
      <header>
        <div className="container header-content">
          <a href="#" className="logo">Nahomi Pisco</a>
          <nav>
            <ul>
              <li><a href="#acerca">Acerca de mí</a></li>
              <li><a href="#temas">Temas de la Unidad</a></li>
              <li><a href="#contacto">Mi repositorio</a></li>
            </ul>
          </nav>
          <a href="#redes" className="social-header-btn">Redes Sociales</a>
        </div>
      </header>

      <main className="container main-content">

        <section id="acerca" className="section">
          <h2 className="section-title">Acerca de mí</h2>

          <div className="personal-info">
            <div className="info-text">
              <p className="intro-text">
                Soy Ariana Nahomi Pisco Ibarra, estudiante de la carrera de Tecnologías de la Información. 
                Este portafolio digital recoge los temas y trabajos realizados en la asignatura de Desarrollo de Sistemas Informáticos.
              </p>

              <div className="details-grid">
                <div className="detail-item">Ariana Nahomi Pisco Ibarra</div>
                <div className="detail-item">Paralelo A</div>
                <div className="detail-item">Desarrollo de Sistemas Informáticos</div>
                <div className="detail-item">Ing. Enrique Macías</div>
              </div>
            </div>

            <div className="profile-image-container">
              <img src="/perfil.jpg" alt="Foto de Perfil" className="profile-image" />
            </div>
          </div>
        </section>

        <hr />

        <section id="temas" className="section">
          <h2 className="section-title">Temas de la Unidad</h2>

          <div className="grid-layout">

            <div className="card">
              <h3 className="card-title">Diseño de Interfaz de Usuario (UI)</h3>
              <p className="card-description">Principios de usabilidad y accesibilidad.</p>
              <a href="https://drive.google.com/file/d/1XN3w8fbJS1noDRkMDeGPZbf64rqaAfsc/view" 
                target="_blank" className="card-link">Ver PDF →</a>
            </div>

            <div className="card">
              <h3 className="card-title">Evaluación de Usabilidad</h3>
              <p className="card-description">Métodos de prueba de experiencia del usuario.</p>
              <a href="https://drive.google.com/file/d/1QqkzbC77VLknBW1MorJ_AccSs23OOZUP/view" 
                target="_blank" className="card-link">Ver PDF →</a>
            </div>

            <div className="card">
              <h3 className="card-title">Desarrollo de Sistemas Informáticos (DSI)</h3>
              <p className="card-description">Marco teórico y práctico de la disciplina.</p>
              <a href="https://drive.google.com/file/d/1fg8SPWJ4hHqDktGtbg00LoAOEwjt4Fap/view" 
                target="_blank" className="card-link">Ver PDF →</a>
            </div>

          </div>
        </section>

        <hr />

        <section id="redes" className="section">
          <h2 className="section-title">Mis Redes Sociales</h2>

          <div className="social-buttons">
            <a href="https://wa.me/qr/XSOXPJCXGZZUP1" target="_blank">
              <img src="Whatsapp.png" alt="WhatsApp" />
            </a>

            <a href="https://www.facebook.com/share/1A5cSTpChn/" target="_blank">
              <img src="Facebook.png" alt="Facebook" />
            </a>

            <a href="https://www.instagram.com/arianaa_pi" target="_blank">
              <img src="Instagram.png" alt="Instagram" />
            </a>

            <a href="https://www.tiktok.com/@ariana.pisco5" target="_blank">
              <img src="Tiktok.png" alt="TikTok" />
            </a>
          </div>
        </section>

        <hr />

        <section id="contacto" className="section contact-section">
          <h2 className="section-title">apisco3096-crypto</h2>
          <p className="contact-text">Puedes encontrar mis proyectos más recientes en mi repositorio.</p>

          <a href="https://github.com/apisco3096-crypto" target="_blank" className="github-button">
            Ir a mi Repositorio de GitHub
          </a>
        </section>

      </main>

      <footer>
        <p>&copy; 2025 Nahomi Pisco. Portafolio Digital.</p>
      </footer>
    </>
  );
}

export default App;
