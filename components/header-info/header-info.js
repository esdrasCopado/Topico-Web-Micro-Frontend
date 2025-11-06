class HeaderInfo extends HTMLElement {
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

        header {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          padding: 2rem;
          text-align: center;
          box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
        }

        h1 {
          margin: 0;
          font-size: 2.5rem;
          font-weight: 700;
          text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.2);
        }

        p {
          margin: 0.5rem 0 0;
          font-size: 1.1rem;
          opacity: 0.95;
        }

        .logo {
          font-size: 3rem;
          margin-bottom: 0.5rem;
        }
      </style>
      <header>
        <div class="logo"></div>
        <h1>Mi Primer Microfrontend</h1>
        <p>Arquitectura modular con Web Components</p>
      </header>
    `;
  }
}

customElements.define('header-info', HeaderInfo);
