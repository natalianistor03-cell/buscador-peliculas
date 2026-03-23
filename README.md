# 🎬 Buscador de Películas

Una aplicación web para buscar películas en tiempo real, construida con React y la API de OMDB.

![React](https://img.shields.io/badge/React-18-61DAFB?logo=react) ![Vite](https://img.shields.io/badge/Vite-5-646CFF?logo=vite) ![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?logo=javascript)

---

## ✨ Características

- 🔍 Búsqueda dinámica de películas por título
- ⏱️ Debounce para optimizar las peticiones a la API
- 🖼️ Visualización de póster, título y año de cada película
- ⚠️ Manejo de estados de carga y errores
- 📱 Diseño responsive

---

## 🚀 Tecnologías utilizadas

- [React](https://react.dev/) — Librería de UI
- [Vite](https://vitejs.dev/) — Bundler y entorno de desarrollo
- [OMDB API](https://www.omdbapi.com/) — API de películas

---

## 📦 Instalación

1. Clona el repositorio:
```bash
git clone https://github.com/tu-usuario/buscador-peliculas.git
cd buscador-peliculas
```

2. Instala las dependencias:
```bash
npm install
```

3. Crea un archivo `.env` en la raíz del proyecto y añade tu API key de OMDB:
```
VITE_API_KEY=tu_api_key_aqui
```

> Puedes obtener una API key gratis en [omdbapi.com](https://www.omdbapi.com/apikey.aspx)

4. Inicia el servidor de desarrollo:
```bash
npm run dev
```

5. Abre [http://localhost:5173](http://localhost:5173) en tu navegador.

---

## 📁 Estructura del proyecto

```
buscador-peliculas/
├── src/
│   ├── components/
│   │   ├── SearchBar.jsx
│   │   ├── MovieList.jsx
│   │   └── MovieCard.jsx
│   ├── App.jsx
│   ├── App.css
│   └── index.css
├── public/
├── index.html
└── package.json
```

---

## 🧠 Conceptos practicados

- `useState` y `useEffect`
- Consumo de APIs con `fetch` y `async/await`
- Componentes y props
- Manejo de estados de carga y error
- Debounce para optimizar peticiones

---

## 📄 Licencia

Este proyecto es de uso libre con fines educativos.
