import { Router } from "express";
import { actualizarActividad, completarActividad, eliminarActividad } from "../controladores/actividades.js";

export const rutasActividades = Router();
rutasActividades.patch("/:id", actualizarActividad);
rutasActividades.put("/:id", actualizarActividad);
rutasActividades.patch("/:id/completar", completarActividad);
rutasActividades.post("/:id/completar", completarActividad);
rutasActividades.delete("/:id", eliminarActividad);
