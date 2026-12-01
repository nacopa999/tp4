import { createClient } from "@libsql/client";
import { app } from "./app.js";

const client = createClient({ url: process.env.DATABASE_URL ?? "file:minicrm.db" });

await client.executeMultiple(`
  CREATE TABLE IF NOT EXISTS clientes (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nombre TEXT NOT NULL,
    apellido TEXT NOT NULL DEFAULT '',
    telefono TEXT NOT NULL DEFAULT '',
    email TEXT NOT NULL UNIQUE,
    domicilio TEXT NOT NULL DEFAULT '',
    fecha_creacion INTEGER
  );
  CREATE TABLE IF NOT EXISTS actividades (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    cliente_id INTEGER NOT NULL REFERENCES clientes(id) ON DELETE CASCADE,
    descripcion TEXT NOT NULL,
    estado TEXT NOT NULL DEFAULT 'pendiente',
    fecha TEXT,
    fecha_creacion INTEGER NOT NULL DEFAULT 0,
    fecha_completada INTEGER
  );
`);

const puerto = Number(process.env.PORT ?? 3000);
app.listen(puerto, () => {
  console.log(`MiniCRM disponible en http://localhost:${puerto}`);
});
