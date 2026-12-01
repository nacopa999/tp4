import { Router } from "express";
import {
  actualizarCliente, crearActividad, crearCliente, eliminarCliente,
  listarActividades, listarClientes, obtenerCliente,
} from "../controladores/clientes.js";

export const rutasClientes = Router();
rutasClientes.get("/", listarClientes);
rutasClientes.post("/", crearCliente);
rutasClientes.get("/:id", obtenerCliente);
rutasClientes.put("/:id", actualizarCliente);
rutasClientes.patch("/:id", actualizarCliente);
rutasClientes.delete("/:id", eliminarCliente);
rutasClientes.get("/:id/actividades", listarActividades);
rutasClientes.post("/:id/actividades", crearActividad);
