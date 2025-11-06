class FooterInfo extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
  }

  connectedCallback() {
    this.render();
  }

  render() {
    const currentYear = new Date().getFullYear();

    this.shadowRoot.innerHTML = `
      <style>
        :host {
          display: block;
          width: 100%;
          margin-top: auto;
        }

        footer {
          background: linear-gradient(135deg, #2c3e50 0%, #34495e 100%);
          color: white;
          padding: 2rem;
          text-align: center;
          margin-top: 3rem;
        }

        .footer-content {
          max-width: 1200px;
          margin: 0 auto;
        }

        .footer-links {
          display: flex;
          justify-content: center;
          gap: 2rem;
          margin-bottom: 1rem;
          flex-wrap: wrap;
        }

        .footer-links a {
          color: #ecf0f1;
          text-decoration: none;
          transition: color 0.3s ease;
          font-size: 1rem;
        }

        .footer-links a:hover {
          color: #3498db;
        }

        .copyright {
          color: #bdc3c7;
          font-size: 0.9rem;
          margin-top: 1rem;
        }

        .social-links {
          display: flex;
          justify-content: center;
          gap: 1.5rem;
          margin: 1.5rem 0;
        }

        .social-link {
          font-size: 1.5rem;
          transition: transform 0.3s ease;
          cursor: pointer;
        }

        .social-link:hover {
          transform: scale(1.2);
        }

        .tech-stack {
          margin-top: 1rem;
          color: #95a5a6;
          font-size: 0.85rem;
        }
      </style>
      <footer>
        <div class="footer-content">
          <div class="footer-links">
            <a href="#home">Inicio</a>
            <a href="#about">Acerca de</a>
            <a href="#components">Componentes</a>
            <a href="#docs">Documentación</a>
            <a href="#contact">Contacto</a>
          </div>

          <div class="social-links">
            <span class="social-link" title="GitHub">🐙</span>
            <span class="social-link" title="Twitter">🐦</span>
            <span class="social-link" title="LinkedIn">💼</span>
          </div>

          <div class="tech-stack">
            Construido con Web Components | Vanilla JavaScript | ES6 Modules
          </div>

          <div class="copyright">
            © ${currentYear} Mi Primer Microfrontend. Todos los derechos reservados.
          </div>
        </div>
      </footer>
    `;
  }
}

customElements.define('footer-info', FooterInfo);
