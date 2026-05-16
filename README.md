# E-Commerce
Tienda online moderna con autenticación de usuarios, catálogo de productos, carrito de compras y pagos integrados con Stripe.
## Funcionalidades
- Autenticación con Firebase (registro e inicio de sesión)
- Catálogo de productos con búsqueda y filtros por categoría
- Detalle de producto con información completa
- Carrito de compras persistente (localStorage)
- Panel de administración para usuarios con rol "admin"
- Checkout seguro con Stripe
- Notificaciones visuales con animaciones fluidas
## Tecnologías
- **Frontend:** React 19, Vite
- **Rutas:** React Router v7
- **Estilos:** Tailwind CSS, DaisyUI
- **Auth y DB:** Firebase Auth, Firestore
- **Pagos:** Stripe Checkout
- **Animaciones:** Framer Motion
- **Formularios:** React Hook Form
- **Deploy:** Vercel
## Implementación
### Requisitos previos
- Node.js 18+
- Proyecto en Firebase (Auth y Firestore)
- Cuenta en Stripe
### Instalación
1. Clonar el repositorio
2. Instalar dependencias: `npm install`
3. Configurar variables de entorno:
   - Copiar `.env.example` a `.env.local`
   - Agregar `STRIPE_SECRET_KEY`
4. Agregar configuración de Firebase en `credenciales.js`
5. Ejecutar `npm run dev`
## Demo
[e-commerce-one-delta-46.vercel.app](https://e-commerce-one-delta-46.vercel.app)
