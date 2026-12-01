import type { RequestHandler } from "express";
import { Clientes } from "../servicios/Clientes.js";

export const actualizarActividad: RequestHandler = async (req, res, next) => {
  try {
    const actividad = await Clientes.actualizarActividad(Number(req.params.id), req.body);
    if (!actividad) { res.status(404).json({ error: "Actividad no encontrada." }); return; }
    res.json(actividad);
  } catch (error) { next(error); }
};

export const completarActividad: RequestHandler = async (req, res, next) => {
  try {
    const actividad = await Clientes.completarActividad(Number(req.params.id));
    if (!actividad) { res.status(404).json({ error: "Actividad no encontrada." }); return; }
    res.json(actividad);
  } catch (error) { next(error); }
};

export const eliminarActividad: RequestHandler = async (req, res, next) => {
  try {
    const actividad = await Clientes.eliminarActividad(Number(req.params.id));
    if (!actividad) { res.status(404).json({ error: "Actividad no encontrada." }); return; }
    res.status(204).send();
  } catch (error) { next(error); }
};
