class Content2Info extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
  }

  connectedCallback() {
    this.render();
    this.setupInteractivity();
  }

  setupInteractivity() {
    const button = this.shadowRoot.querySelector('.interactive-button');
    const counter = this.shadowRoot.querySelector('.counter');
    let count = 0;

    button.addEventListener('click', () => {
      count++;
      counter.textContent = count;
    });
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
          color: #764ba2;
          font-size: 2rem;
          margin-bottom: 1rem;
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .icon {
          font-size: 2rem;
        }

        .interactive-demo {
          background: linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%);
          padding: 2rem;
          border-radius: 8px;
          margin-top: 1.5rem;
          text-align: center;
        }

        .interactive-button {
          background: #764ba2;
          color: white;
          border: none;
          padding: 1rem 2rem;
          font-size: 1.1rem;
          border-radius: 8px;
          cursor: pointer;
          transition: all 0.3s ease;
          box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
        }

        .interactive-button:hover {
          background: #667eea;
          transform: translateY(-2px);
          box-shadow: 0 6px 12px rgba(0, 0, 0, 0.15);
        }

        .counter-display {
          margin-top: 1.5rem;
          font-size: 1.5rem;
          color: #333;
        }

        .counter {
          font-weight: bold;
          color: #764ba2;
          font-size: 2rem;
        }

        .description {
          color: #666;
          line-height: 1.6;
          margin-bottom: 1.5rem;
        }
      </style>
      <div class="content-section">
        <h2><span class="icon">⚡</span> Componente Interactivo</h2>
        <p class="description">
          Este microfrontend demuestra cómo los Web Components pueden tener su propia
          lógica y estado interno, funcionando de manera completamente independiente.
        </p>
        <div class="interactive-demo">
          <button class="interactive-button">¡Haz clic aquí!</button>
          <div class="counter-display">
            Clicks: <span class="counter">0</span>
          </div>
        </div>
      </div>
    `;
  }
}

customElements.define('content2-info', Content2Info);
