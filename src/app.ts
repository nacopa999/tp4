import express, { type ErrorRequestHandler } from "express";
import { fileURLToPath } from "node:url";
import { rutasActividades } from "./rutas/actividades.js";
import { rutasClientes } from "./rutas/clientes.js";

export const app = express();
app.use(express.json());
app.use(express.static(fileURLToPath(new URL("../public", import.meta.url))));
app.use("/api/clientes", rutasClientes);
app.use("/api/actividades", rutasActividades);

app.use(((error, _req, res, _next) => {
  if (error instanceof Error) {
    if (error.message === "ACTIVIDAD_COMPLETADA") {
      res.status(409).json({ error: "Las actividades completadas no se pueden editar ni eliminar." }); return;
    }
    if (error.message.includes("obligatori") || error.message.includes("Ya existe")) {
      res.status(400).json({ error: error.message }); return;
    }
  }
  console.error(error);
  res.status(500).json({ error: "Error interno del servidor." });
}) satisfies ErrorRequestHandler);
