# 💬 WhatsApp Web Clone - TP Final Frontend UTN

## 📌 Descripción del Desafío Elegido
Este proyecto consiste en el desarrollo de una aplicación web interactiva que replica las características principales y la interfaz de usuario de **WhatsApp Web**, desarrollada con **React**.

El objetivo principal fue construir una Single Page Application (SPA) completa, fluida y reactiva, que incluye:
- **Gestión de Contactos**: Creación de nuevos contactos, filtrado por chats no leídos y favoritos, edición de nombres y eliminación de contactos.
- **Chat e Interacción**: Envío y recepción de mensajes de texto e imágenes, selector de emojis, edición y eliminación de mensajes, marcación de mensajes destacados (⭐), y vaciado completo de chats.
- **Funcionalidades Avanzadas e Info del Contacto**:
  - Simulación interactiva de **Videollamadas** y **Llamadas de Voz** con controles en vivo (silenciar micrófono, cámara, temporizador en tiempo real y colgar).
  - Configuración de **Notificaciones Silenciadas** con interruptor (toggle).
  - Selección de **Mensajes Temporales** (*Desactivados, 24 horas, 7 días, 90 días*).
  - Visor modal de **Mensajes Destacados** con opción para quitar destacados.
  - Buscador de mensajes dentro del chat activo.
- **Diseño Responsivo**: Adaptación completa para todo tipo de pantallas desde dispositivos móviles estrechos (**320px**) hasta monitores panorámicos (**2000px+**).

---

## 🛠️ Librerías y Tecnologías Utilizadas

- **React 19** (`react`, `react-dom`): Desarrollo basado en componentes funcionales, hooks (`useState`, `useEffect`, `useContext`) y gestión del estado global mediante **Context API** (`ContactContext`).
- **React Router DOM 7** (`react-router-dom`): Sistema de enrutamiento dinámico para navegar entre las vistas (`/`, `/home`, `/contact/:contact_id`, `/contact/new`) utilizando `BrowserRouter`, `Routes`, `Route`, `Outlet`, `useParams`, `useNavigate` y `Link`.
- **Vite 8** (`vite`, `@vitejs/plugin-react`): Herramienta de compilación y servidor de desarrollo de alto rendimiento.
- **CSS3 Vanilla**: Estilizado nativo utilizando variables CSS (`:root`), Flexbox, CSS Grid y Media Queries avanzadas para garantizar una experiencia fluida sin dependencias externas de diseño.

---

## 🚀 Dificultades Presentadas a la Hora de Resolverse

1. **Gestión del Estado Global Complejo**:
   - Mantener la sincronización entre el estado global de contactos y los mensajes individuales en `ContactContext`. Se requirió diseñar funciones inmutables para actualizar contadores de no leídos (`unreadCount`), último mensaje visible (`lastMessage`), estados de favoritos (`isFavorite`), notificaciones silenciadas (`isMuted`), y banderas de mensajes temporales de forma sincrónica.

2. **Adaptabilidad Responsiva en Vistas Móviles**:
   - Diseñar la transición entre la vista de 2 columnas (Sidebar + Chat) en escritorio y la vista móvil de 1 sola columna. Se resolvió mediante un manejo limpio de estilos y clases dinámicas (`is-chat-active`), permitiendo que en pantallas de **320px** a **768px** se oculte o muestre la barra lateral o el panel del chat según la ruta activa.

3. **Control de Modales y Superposiciones Interactivas**:
   - Implementar el overlay interactivo para llamadas y videollamadas con temporizadores que se limpian correctamente al colgar (`clearInterval`), evitando fugas de memoria o renderizados innecesarios mientras se interactúa con otros modales (info del contacto, mensajes destacados, adjuntos y emojis).

---

## 💻 Instrucciones para Ejecutar el Proyecto Localmente

1. Clonar o descargar el repositorio.
2. Instalar las dependencias del proyecto:
   ```bash
   npm install
   ```
3. Iniciar el servidor de desarrollo local:
   ```bash
   npm run dev
   ```
4. Abrir en el navegador la dirección indicada por Vite (por defecto `http://localhost:5173`).
