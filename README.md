# E-Commerce

Aplicación de e-commerce full-stack construida con React 19, Firebase y Stripe. Incluye autenticación, carrito persistente, filtros de productos y checkout real con Stripe.

<!-- Agregá una captura de pantalla o GIF aquí -->
<!-- ![Vista previa](./preview.png) -->

## Demo en vivo

<!-- [🔗 Ver demo](https://tu-url.vercel.app) -->

_Próximamente_

## Funcionalidades

- **Autenticación** — Registro e inicio de sesión con Firebase Auth. Perfiles de usuario guardados en Firestore.
- **Rol administrador** — Los usuarios con `role: "admin"` en Firestore tienen acceso a un panel de administración.
- **Catálogo de productos** — Productos obtenidos desde una API externa con búsqueda por nombre, filtro por categoría y paginación.
- **Detalle de producto** — Información completa con imagen, precio, stock y acción de agregar al carrito.
- **Carrito persistente** — El estado del carrito se guarda en `localStorage` y sobrevive recargas. Permite modificar cantidades y eliminar productos.
- **Checkout con Stripe** — Una función serverless genera una sesión de Stripe y redirige al usuario a la página de pago.
- **Animaciones** — Transiciones fluidas con Framer Motion en toda la interfaz.
- **Notificaciones** — Feedback visual en las acciones del carrito mediante react-hot-toast.

## Stack tecnológico

| Área        | Tecnología                  |
| ----------- | --------------------------- |
| Frontend    | React 19, Vite              |
| Rutas       | React Router v7             |
| Estilos     | Tailwind CSS, DaisyUI       |
| Auth y DB   | Firebase Auth, Firestore    |
| Pagos       | Stripe Checkout             |
| Animaciones | Framer Motion               |
| Formularios | React Hook Form             |
| API         | Función serverless (Vercel) |

## Cómo ejecutarlo

### Requisitos previos

- Node.js 18+
- Un proyecto en [Firebase](https://firebase.google.com/) con Auth y Firestore habilitados
- Una cuenta en [Stripe](https://stripe.com/)

### Instalación

```bash
# 1. Clonar el repositorio
git clone https://github.com/tu-usuario/e-commerce.git
cd e-commerce

# 2. Instalar dependencias
npm install

# 3. Configurar variables de entorno
cp .env.example .env.local
# Completar STRIPE_SECRET_KEY en .env.local

# 4. Agregar la configuración de Firebase en credenciales.js

# 5. Iniciar el servidor de desarrollo
npm run dev
```

### Variables de entorno

| Variable            | Descripción                                |
| ------------------- | ------------------------------------------ |
| `STRIPE_SECRET_KEY` | Tu clave secreta de Stripe (`sk_test_...`) |

> La configuración de Firebase está en `credenciales.js` — no la subas al repositorio si contiene claves sensibles.

## Estructura del proyecto

```
src/
├── api/            # Hooks de fetching de datos
├── CardProducts/   # Componente de tarjeta de producto
├── components/     # Navbar, formularios de Login y Registro
├── context/        # AuthContext, CartContext, ProductContext
├── layout/         # Shell de la app con Navbar
└── pages/          # Home, Cart, DetailProduct, Login, Registrarse, Success
api/
└── checkout.js     # Función serverless de Stripe (Vercel)
```

## Deploy

El proyecto está listo para deployar en [Vercel](https://vercel.com/):

1. Subir el repositorio a GitHub
2. Importarlo en Vercel
3. Agregar `STRIPE_SECRET_KEY` en **Configuración del proyecto → Variables de entorno**
4. Hacer deploy
