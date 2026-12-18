# Los Pinos — Resort & Camping 🌲

Sitio web de Los Pinos Resort & Camping, Buenaventura, Holguín, Cuba.
Sitio oficial [lospinoshlg.com](https://lospinoshlg.com).

## Tecnologías

- React y React Router para las vistas y sus componentes.
- Vite para el desarrollo y la compilación.
- Node.js y Express para el servidor y la API REST.
- MongoDB y Mongoose para el catálogo gastronómico.
- CSS convencional organizado por vista y componentes compartidos.

## Estructura

```text
client/
├── public/images/       # Imágenes originales
├── src/
│   ├── components/      # Navegación, tarjetas, modales, WhatsApp y pie de página
│   │   └── home/        # Secciones de inicio
│   ├── hooks/           # Animación al entrar en pantalla
│   ├── pages/           # Inicio, ofertas y galería
│   ├── services/        # Cliente de la API
│   ├── styles/          # CSS global y por vista
│   ├── App.jsx          # Rutas y estructura común
│   └── main.jsx         # Entrada de React
├── index.html
└── vite.config.mjs
server/
├── config/              # Conexión a MongoDB
├── controllers/         # Lógica de la API
├── data/                # Catálogo original e importación inicial
├── models/              # Esquemas de Mongoose
├── routes/              # Rutas REST
├── app.js               # Aplicación Express
└── local-server.js      # Servidor de desarrollo y producción
```

## Desarrollo local

Requiere Node.js 22.12 o superior.

```bash
npm install
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000).

El cliente y la API usan el mismo puerto. Por defecto el catálogo se sirve
desde el JSON original incluido en el servidor, con sus 30 productos.

## Configurar MongoDB

1. Copia `.env.example` a `.env`.
2. Configura `MONGODB_URI` con tu instancia local o remota de MongoDB.
3. Importa los productos iniciales con `npm run seed`.
4. Ejecuta `npm run dev`.

La importación conserva los productos existentes con el mismo identificador.
Cuando se configura MongoDB, la API consulta la colección de productos.

## Producción

```bash
npm run build
npm start
```

Express sirve el cliente compilado y la API REST. Las rutas
`/`, `/offers` y `/gallery` admiten acceso directo y recarga.
La API del catálogo está disponible en `GET /api/products`.

## English

Los Pinos Resort & Camping's website is built with React, Vite, Express,
Node.js and MongoDB. Run `npm install` and `npm run dev` to start it at
`http://localhost:3000`. To use MongoDB, configure `MONGODB_URI` in
`.env` and run `npm run seed`. Use `npm run build` and `npm start`
for production.
