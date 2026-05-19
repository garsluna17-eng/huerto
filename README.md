# Huerto FCA — BioLink UABC

Landing del Huerto Universitario de la Facultad de Contaduría y Administración (UABC).

## Páginas

| Ruta | Archivo | Descripción |
|------|---------|-------------|
| `/` | `index.html` | Inicio |
| `/especies.html` | Catálogo botánico con búsqueda |
| `/talleres.html` | Talleres en video con filtros |
| `/jornadas.html` | Jornadas y eventos |
| `/voluntariado.html` | Programa de voluntariado |

## Desarrollo local

Abre `index.html` en el navegador o usa un servidor estático:

```bash
npx serve .
```

## Estructura

```
├── index.html
├── especies.html
├── talleres.html
├── jornadas.html
├── voluntariado.html
├── css/styles.css
└── js/
    ├── data.js       # Contenido (plantas, talleres, eventos)
    ├── components.js # Header, footer, tarjetas
    └── app.js        # Interacciones
```

## Licencia

Proyecto académico — FCA UABC.
