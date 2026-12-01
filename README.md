# MiniCRM

MiniCRM desarrollado con Node.js, TypeScript, Express, Drizzle y SQLite. Incluye una interfaz React embebida en `public/MiniCRM.html`.

## Ejecutar

```bash
npm install
npm run dev
```

Abrir `http://localhost:3000/MiniCRM.html`.

## API

- `GET /api/clientes`
- `POST /api/clientes`
- `PUT /api/clientes/:id`
- `DELETE /api/clientes/:id`
- `GET /api/clientes/:id/actividades`
- `POST /api/clientes/:id/actividades`
- `PATCH /api/actividades/:id`
- `PATCH /api/actividades/:id/completar`
- `DELETE /api/actividades/:id`
