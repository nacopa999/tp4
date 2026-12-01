import type { RequestHandler } from "express";
import { Clientes } from "../servicios/Clientes.js";

export const listarClientes: RequestHandler = async (req, res, next) => {
  try {
    res.json(await Clientes.listar(String(req.query.q ?? req.query.buscar ?? "")));
  } catch (error) { next(error); }
};

export const obtenerCliente: RequestHandler = async (req, res, next) => {
  try {
    const cliente = await Clientes.obtenerPorId(Number(req.params.id));
    if (!cliente) { res.status(404).json({ error: "Cliente no encontrado." }); return; }
    res.json(cliente);
  } catch (error) { next(error); }
};

export const crearCliente: RequestHandler = async (req, res, next) => {
  try { res.status(201).json(await Clientes.crear(req.body)); }
  catch (error) { next(error); }
};

export const actualizarCliente: RequestHandler = async (req, res, next) => {
  try {
    const cliente = await Clientes.actualizar(Number(req.params.id), req.body);
    if (!cliente) { res.status(404).json({ error: "Cliente no encontrado." }); return; }
    res.json(cliente);
  } catch (error) { next(error); }
};

export const eliminarCliente: RequestHandler = async (req, res, next) => {
  try {
    const cliente = await Clientes.eliminar(Number(req.params.id));
    if (!cliente) { res.status(404).json({ error: "Cliente no encontrado." }); return; }
    res.status(204).send();
  } catch (error) { next(error); }
};

export const listarActividades: RequestHandler = async (req, res, next) => {
  try {
    if (!await Clientes.obtenerPorId(Number(req.params.id))) {
      res.status(404).json({ error: "Cliente no encontrado." }); return;
    }
    res.json(await Clientes.listarActividades(Number(req.params.id)));
  } catch (error) { next(error); }
};

export const crearActividad: RequestHandler = async (req, res, next) => {
  try { res.status(201).json(await Clientes.crearActividad(Number(req.params.id), req.body)); }
  catch (error) {
    if (error instanceof Error && error.message === "CLIENTE_NO_ENCONTRADO") {
      res.status(404).json({ error: "Cliente no encontrado." }); return;
    }
    next(error);
  }
};
