# 🎬 CineScope – Explorador de Películas

Aplicación Angular moderna para explorar películas usando la API de The Movie Database (TMDB) con funcionalidades de búsqueda, favoritos y detalles.

## 🎯 Características

- 🎥 Explorar películas populares y más valoradas
- 🔍 Búsqueda de películas
- ⭐ Sistema de favoritos
- 📄 Paginación
- 📱 Diseño responsive
- 🎨 Diseño moderno con Angular Material
- 💾 Almacenamiento local de favoritos
- 🚀 Lazy Loading de módulos

## 🛠️ Tecnologías

- **Angular** 17+
- **Angular Material** - Componentes UI
- **RxJS** - Programación reactiva
- **HTTPClient** - Consumo de APIs REST
- **TMDB API** - Base de datos de películas
- **Lazy Loading** - Carga perezosa de módulos
- **TypeScript** - Lenguaje principal

## 🔑 Configuración de API

1. Obtén una API key gratuita en [TMDB](https://www.themoviedb.org/settings/api)
2. Crea un archivo `src/environments/environment.ts`:

```typescript
export const environment = {
  production: false,
  tmdbApiKey: 'TU_API_KEY_AQUI',
  tmdbApiUrl: 'https://api.themoviedb.org/3',
  tmdbImageUrl: 'https://image.tmdb.org/t/p/w500'
};
```

## 📦 Instalación

```bash
# Instalar dependencias
npm install

# Ejecutar en desarrollo
ng serve

# Compilar para producción
ng build --prod
```

## 🚀 Uso

1. **Explorar películas:** Navega por películas populares y más valoradas
2. **Buscar:** Usa el buscador para encontrar películas específicas
3. **Ver detalles:** Haz clic en una película para ver información detallada
4. **Agregar a favoritos:** Guarda tus películas favoritas
5. **Navegar páginas:** Usa la paginación para ver más resultados

## 📁 Estructura del Proyecto

```
cinescope/
├── src/
│   ├── app/
│   │   ├── components/
│   │   │   ├── movie-list/
│   │   │   ├── movie-card/
│   │   │   ├── movie-detail/
│   │   │   └── movie-search/
│   │   ├── modules/
│   │   │   └── movies/
│   │   ├── services/
│   │   │   └── movie.service.ts
│   │   └── app-routing.module.ts
│   └── environments/
└── README.md
```

## 🎨 Capturas

*Capturas de pantalla del proyecto*

## 🔗 Demo

[Ver Demo en StackBlitz](https://stackblitz.com/) o [GitHub Pages](https://github.com/tu-usuario/angular-portfolio/cinescope)

## 📝 Licencia

MIT License

---

**Desarrollado con ❤️ usando Angular**

