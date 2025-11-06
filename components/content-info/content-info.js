class ContentInfo extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
  }

  connectedCallback() {
    this.render();
  }

  render() {
    this.shadowRoot.innerHTML = `
      <style>
        :host {
          display: block;
          width: 100%;
        }

        .content-section {
          background: white;
          padding: 2rem;
          margin: 2rem auto;
          max-width: 1200px;
          border-radius: 12px;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
        }

        h2 {
          color: #667eea;
          font-size: 2rem;
          margin-bottom: 1rem;
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .icon {
          font-size: 2rem;
        }

        .features {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 1.5rem;
          margin-top: 2rem;
        }

        .feature-card {
          background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
          padding: 1.5rem;
          border-radius: 8px;
          transition: transform 0.3s ease;
        }

        .feature-card:hover {
          transform: translateY(-5px);
        }

        .feature-card h3 {
          color: #333;
          margin: 0 0 0.5rem 0;
          font-size: 1.2rem;
        }

        .feature-card p {
          color: #666;
          margin: 0;
          line-height: 1.6;
        }
      </style>
      <div class="content-section">
        <h2><span class="icon"></span> Características de los Microfrontends</h2>
        <div class="features">
          <div class="feature-card">
            <h3> Independientes</h3>
            <p>Cada componente funciona de manera autónoma sin depender de otros.</p>
          </div>
          <div class="feature-card">
            <h3> Reutilizables</h3>
            <p>Los Web Components pueden usarse en múltiples proyectos fácilmente.</p>
          </div>
          <div class="feature-card">
            <h3> Encapsulados</h3>
            <p>Shadow DOM mantiene los estilos y lógica aislados del resto de la página.</p>
          </div>
        </div>
      </div>
    `;
  }
}

customElements.define('content-info', ContentInfo);
