# Aplicación de Reserva de Artículos

Proyecto Angular minimal generado para gestionar artículos, usuarios y reservas.

## Estructura principal
- `src/app/models.ts`: modelos `User`, `Article`, `Reservation`.
- `src/app/services`: `AuthService`, `ArticleService`, `ReservationService` (persistencia en `localStorage`).
- `src/app/components`: componentes para `login`, `register`, lista de artículos, reserva y panel de administración.
- `src/app/app.routes.ts`: rutas de la aplicación.

## Cómo ejecutar

1. Instalar dependencias:

```bash
npm install
```

2. Ejecutar aplicación en modo desarrollo:

```bash
npm start
```

Nota: la app está pensada sobre un scaffold Angular existente. Si hay errores de versión, asegúrate de usar Angular 16+ (standalone components).

## Análisis UI/UX (opinión rápida)

- **Diseño general**: Interfaz básica y funcional. Uso de enlace rápido en la cabecera para navegación.
- **Visibilidad del estado**: Falta feedback visual más rico (toasts, estados de carga, validaciones inline más visibles).
- **Control de errores**: Mensajes de error simples; conviene normalizar y mostrar alertas consistentes.
- **Flujo de reserva**: La selección de fecha/hora usa `datetime-local` — es simple y comprensible, pero para UX más pulido se recomienda un calendario visual con selección de intervalos y bloqueo visual de franjas ocupadas.
- **Heurística rápida**: coherencia visual y navegación clara; mejorar accesibilidad (labels, roles ARIA), y evitar dependencias en rutas absolutas en `href`.

## Análisis del código generado

- **Errores conocidos / limitaciones**:
  - Autenticación es en memoria + `localStorage` (no segura para producción).
  - No hay cifrado de contraseñas.
  - Guardas de rutas muy simples (sin redirección al intentar acceder a página protegida si no está autenticado).
  - Uso de `datetime-local` limita control sobre zonas horarias y granularidad.
  - Templates inline y lógica en componentes es suficiente para demo, pero conviene separar templates y añadir tests.

- **Posibles mejoras**:
  - Integrar un backend real (Express/Node, Firebase, etc.) y usar JWT.
  - Añadir validaciones más robustas (reactive forms) y mensajes de error centralizados.
  - Mejorar UI con Angular Material o Tailwind + componente de calendario que muestre franjas ocupadas.
  - Añadir pruebas unitarias e2e (Karma/Jasmine o Cypress).
  - Añadir logging y manejo de errores global.

## Publicar en GitHub

1. Inicializar repo (si aún no existe):

```bash
git init
git add .
git commit -m "Initial AI-generated reservation app"
```

2. Crear repo en GitHub y añadir remoto, por ejemplo:

```bash
git remote add origin https://github.com/tu-usuario/tu-repo.git
git branch -M main
git push -u origin main
```

Reemplaza `tu-usuario/tu-repo` por el repositorio que crees.

---

Si quieres, puedo:
- Ejecutar `npm install` y `npm start` en tu entorno (si me autorizas a usar tareas).
- Añadir mejoras de UI con Angular Material y un calendario visual.
- Preparar un script de export para despliegue (Netlify/Vercel/GitHub Pages).
# Diagnostico

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 21.0.5.

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Vitest](https://vitest.dev/) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
