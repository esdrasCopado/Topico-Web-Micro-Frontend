# Mi Primer Microfrontend

Una página web construida con arquitectura de microfrontends usando Web Components nativos.

## Descripción

Este proyecto demuestra cómo crear una aplicación web modular utilizando Web Components independientes que funcionan como microfrontends. Cada componente está completamente encapsulado y puede funcionar de manera autónoma.

## Componentes

### 1. `<header-info>`
Componente de encabezado principal que muestra el título y descripción del proyecto.

**Ubicación:** `components/header-info/header-info.js`

### 2. `<content-info>`
Sección de contenido que presenta las características principales de los microfrontends con tarjetas informativas.

**Ubicación:** `components/content-info/content-info.js`

### 3. `<content2-info>`
Componente interactivo que demuestra el manejo de estado interno y eventos en un Web Component.

**Ubicación:** `components/content2-info/content2-info.js`

### 4. `<footer-info>`
Pie de página con enlaces de navegación, redes sociales e información del proyecto.

**Ubicación:** `components/footer-info/footer-info.js`

## Estructura del Proyecto

```
mi-primer-microfrontend/
├── index.html                          # Página principal
├── styles/
│   └── global.css                      # Estilos globales
├── components/
│   ├── header-info/
│   │   └── header-info.js             # Web Component del header
│   ├── content-info/
│   │   └── content-info.js            # Web Component de contenido
│   ├── content2-info/
│   │   └── content2-info.js           # Web Component interactivo
│   └── footer-info/
│       └── footer-info.js             # Web Component del footer
└── README.md
```

## Características

- **Independencia:** Cada componente funciona de manera autónoma
- **Encapsulación:** Uso de Shadow DOM para aislar estilos y lógica
- **Modularidad:** Arquitectura basada en ES6 Modules
- **Reutilización:** Los componentes pueden ser fácilmente portados a otros proyectos
- **Sin dependencias:** Construido con JavaScript vanilla, sin frameworks

## Instalación y Uso

⚠️ **IMPORTANTE:** Los módulos ES6 requieren un servidor HTTP. NO puedes abrir el archivo directamente con doble clic debido a las políticas CORS del navegador.

1. Clona el repositorio:
```bash
git clone https://github.com/tu-usuario/mi-primer-microfrontend.git
```

2. Navega al directorio del proyecto:
```bash
cd mi-primer-microfrontend
```

3. Inicia un servidor local (elige una opción):

### Opción 1: Usando el servidor Python incluido (Recomendado)

```bash
python server.py
```

El servidor se iniciará automáticamente en http://localhost:8000 y abrirá tu navegador.

### Opción 2: Live Server (VS Code)

```bash
# 1. Instala la extensión "Live Server" en VS Code
# 2. Haz clic derecho en index.html
# 3. Selecciona "Open with Live Server"
```

### Opción 3: Python Simple Server

```bash
python -m http.server 8000
# Luego abre: http://localhost:8000
```

### Opción 4: Node.js http-server

```bash
# Instala http-server globalmente
npm install -g http-server

# Ejecuta el servidor
http-server -p 8000

# Abre: http://localhost:8000
```

## Tecnologías Utilizadas

- **HTML5:** Estructura semántica
- **CSS3:** Estilos y animaciones
- **JavaScript ES6+:** Web Components API
- **Shadow DOM:** Encapsulación de estilos
- **Custom Elements:** Definición de elementos personalizados

## Ventajas de los Microfrontends

1. **Desarrollo independiente:** Equipos pueden trabajar en componentes sin conflictos
2. **Despliegue incremental:** Actualizar componentes sin redeploy completo
3. **Escalabilidad:** Fácil agregar nuevos componentes
4. **Mantenibilidad:** Código organizado y modular
5. **Tecnología agnóstica:** Cada componente puede usar su propia tecnología

## Navegadores Compatibles

- Chrome/Edge (últimas versiones)
- Firefox (últimas versiones)
- Safari (últimas versiones)
- Opera (últimas versiones)

## Autor

Creado como proyecto de aprendizaje de microfrontends y Web Components.

## Licencia

MIT License - Libre para uso educativo y comercial.
