# CV React App

Aplicación web de CV/resume personal, **responsive**, construida con **React**, con **soporte multilenguaje** (Español / Inglés) y un **modal de contacto profesional**.

---

## 🎯 Características

* **Cambio de idioma (ES/EN)** con persistencia usando `localStorage`.
* **Header animado** con [Framer Motion](https://www.framer.com/motion/).
* **Secciones dinámicas** de Skills, Experiencia y Proyectos a partir de un archivo JSON.
* **Modal de contacto profesional** que incluye:

  * Copiar email al portapapeles
  * Enlace al perfil de LinkedIn
  * Interfaz centrada y moderna
* **Tema oscuro** con colores consistentes y efectos hover.
* **Diseño responsive** adaptable a móviles y pantallas grandes.

---

## 🛠 Tecnologías

* **React 18** – Biblioteca de UI
* **Framer Motion** – Animaciones
* **CSS Variables** – Tema oscuro y colores consistentes
* **LocalStorage** – Persistencia del idioma
* **Vite / Create React App** – Herramienta de build (dependiendo de tu setup)

---

## 📁 Estructura del proyecto

```
cv-react/
├─ src/
│  ├─ components/
│  │  ├─ Header.jsx
│  │  ├─ Skills.jsx
│  │  ├─ Experience.jsx
│  │  ├─ Projects.jsx
│  │  └─ ContactModal.jsx
│  ├─ data/
│  │  └─ cv.json
│  ├─ App.jsx
│  ├─ main.jsx
│  └─ index.css
├─ package.json
└─ README.md
```

* `cv.json` contiene toda la información personal, habilidades, experiencia y proyectos.
* `components/` incluye los componentes React para las secciones y el modal.
* `App.jsx` maneja el estado del idioma y renderiza el layout principal.
* `ContactModal.jsx` gestiona la copia del email y el enlace a LinkedIn.

---

## 🚀 Cómo empezar

### 1. Clonar el repositorio

```bash
git clone https://github.com/tuusuario/cv-react.git
cd cv-react
```

### 2. Instalar dependencias

```bash
npm install
```

### 3. Ejecutar la aplicación

```bash
npm run dev
```

o si usas Create React App:

```bash
npm start
```

Abrí [http://localhost:3000](http://localhost:3000) en tu navegador.

---

## 🎨 Personalización

* **Agregar proyectos, experiencia o habilidades:** Editar `src/data/cv.json`.
* **Cambiar colores o fuentes:** Modificar las variables CSS en `index.css`.
* **Agregar más enlaces sociales:** Extender `ContactModal.jsx` con más `<a>`.

---

## 💡 Notas

* La selección de idioma se **mantiene** incluso al recargar la página gracias a `localStorage`.
* El modal se cierra al hacer click fuera del contenido o en el botón de cerrar.
* Las animaciones usan Framer Motion para transiciones suaves.

---

## 📌 Licencia

Este proyecto está licenciado bajo **MIT**.


