# Los Pinos — Resort & Camping 🌲

Este es el repositorio del sitio web de Los Pinos Resort & Camping, alojado en **Vercel** bajo el dominio **[lospinoshlg.com](https://lospinoshlg.com)**.

---

# 🇪🇸 Versión en Español

¡Bienvenido al proyecto web de **Los Pinos Resort & Camping**! 🌲

Esta es la plataforma oficial que desarrollé para **Los Pinos** (Buenaventura, Holguín). El objetivo fue crear una experiencia online tan premium y acogedora como el propio resort.

Puedes ver el proyecto en vivo aquí: 👉 **[lospinoshlg.com](https://lospinoshlg.com)**

### ✨ Lo que hace especial a este proyecto
- **Diseño Premium y Fluido**: Una interfaz moderna con animaciones suaves y un menú móvil que se siente como una app nativa.
- **Gastronomía a un clic**: Un menú interactivo donde puedes explorar todos los platos (pizzas, comida criolla, etc.) y ver sus ingredientes en detalle.
- **Galería Inmersiva**: Un visor de fotos a pantalla completa (*Lightbox*) para que los usuarios se enamoren del lugar antes de ir.
- **Reservas sin fricción**: Botones estratégicos que conectan directamente con WhatsApp para cerrar reservas al instante.
- **Ubicación exacta**: Mapa de Google integrado para que nadie se pierda.

### 🛠️ Cómo está construido
Prioricé el rendimiento y la velocidad, evitando frameworks pesados donde no eran necesarios:
- **Frontend**: HTML5 semántico, CSS3 moderno (Flexbox, Grid, Variables) y JavaScript puro (ES6+) organizado en clases modulares.
- **Backend y Despliegue**: Un servidor local ligero con Node.js/Express para el desarrollo, y alojamiento en la nube con Vercel para despliegues automáticos rápidos y seguros.

### 📁 Estructura del Proyecto
```text
Product(Web)/
│
├── index.html            # Página de inicio (Home)
├── package.json          # Configuración de dependencias y scripts de Node.js
├── styles/               # Hojas de estilo CSS organizadas por módulo
│   ├── home.css
│   ├── gallery.css
│   ├── offers.css
│   └── popup.css
│
├── scripts/              # Archivos JavaScript de lógica de la aplicación
│   ├── main.js           # Punto de entrada principal (inicializador modular)
│   └── src/              # Módulos de Javascript específicos
│       ├── MobileMenu.js # Lógica de menú responsive
│       ├── Gallery.js    # Lógica de la galería y Lightbox
│       └── OffersPage.js # Lógica del carrusel de comida y modal de ingredientes
│
├── src/                  # Vistas adicionales
│   ├── gallery/
│   │   └── gallery.html  # Página de Galería de fotos
│   └── offers/
│       └── offers.html   # Página de Menú y Ofertas
│
└── server/               # Servidor local Node.js / Express
    ├── local-server.js   # Archivo principal del servidor Express
    └── router/           # Enrutamiento de la aplicación
```

### 💻 Pruébalo en local
Si quieres correr el código en tu máquina, es súper sencillo:
1. **Instala las dependencias**:
   ```bash
   npm install
   ```
2. **Levanta el entorno**:
   ```bash
   npm run dev
   ```
3. **Ábrelo en tu navegador**:
   [http://localhost:3000](http://localhost:3000)

---

# 🇬🇧 English Version

Welcome to **Los Pinos Resort & Camping** Web Project! 🌲

This is the official platform I built for **Los Pinos** (Buenaventura, Holguín, Cuba). The goal was to create an online presence just as premium and welcoming as the resort itself.

Check it out live here: 👉 **[lospinoshlg.com](https://lospinoshlg.com)**

### ✨ What makes this project special
- **Premium & Fluid Design**: A modern interface with smooth scroll animations and a highly intuitive mobile menu.
- **Interactive Menu**: A clean, categorized carousel where users can explore the full culinary offering and dish ingredients.
- **Immersive Gallery**: A custom full-screen lightbox to showcase the resort's beautiful spaces.
- **Frictionless Bookings**: Call-to-action buttons directly integrated with WhatsApp for instant reservations.
- **Exact Location**: An embedded Google Map so guests can find us easily.

### 🛠️ How it's built
I focused on performance and accessibility, keeping the stack clean and fast:
- **Frontend**: Semantic HTML5, modern CSS3 (Variables, Flexbox, Grid), and modular Vanilla JavaScript (ES6+).
- **Backend & Deployment**: A lightweight Node.js & Express server for a clean local development environment, automatically deployed and hosted on Vercel for top-tier performance.

### 📁 Project Structure
```text
Product(Web)/
│
├── index.html            # Homepage (Home)
├── package.json          # Node.js dependency and script configuration
├── styles/               # CSS stylesheets organized by module
│   ├── home.css
│   ├── gallery.css
│   ├── offers.css
│   └── popup.css
│
├── scripts/              # JavaScript application logic files
│   ├── main.js           # Main entry point (modular initializer)
│   └── src/              # Specific Javascript modules
│       ├── MobileMenu.js # Responsive menu logic
│       ├── Gallery.js    # Gallery and Lightbox logic
│       └── OffersPage.js # Food carousel and ingredients modal logic
│
├── src/                  # Additional views
│   ├── gallery/
│   │   └── gallery.html  # Photo Gallery page
│   └── offers/
│       └── offers.html   # Menu & Offers page
│
└── server/               # Node.js / Express local server
    ├── local-server.js   # Main Express server file
    └── router/           # Application routing
```

### 💻 Run it locally
Want to test the code on your machine? It's easy:
1. **Install dependencies**:
   ```bash
   npm install
   ```
2. **Start the server**:
   ```bash
   npm run dev
   ```
3. **Open in your browser**:
   [http://localhost:3000](http://localhost:3000)
