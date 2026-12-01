import { createClient } from "@libsql/client";
import { Clientes } from "./servicios/Clientes.js";

const client = createClient({ url: process.env.DATABASE_URL ?? "file:minicrm.db" });
await client.execute("DELETE FROM actividades");
await client.execute("DELETE FROM clientes");

const muestra = [
  ["Ana", "García", "ana.garcia@example.com", "381 555 0123", "San Martín 450, Yerba Buena"],
  ["Bruno", "López", "bruno.lopez@example.com", "", ""],
  ["Carla", "Pérez", "carla.perez@example.com", "", ""],
  ["Diego", "Ruiz", "diego.ruiz@example.com", "", ""],
  ["Elena", "Torres", "elena.torres@example.com", "", ""],
  ["Federico", "Díaz", "federico.diaz@example.com", "", ""],
  ["Gabriela", "Sosa", "gabriela.sosa@example.com", "", ""],
] as const;

for (const [nombre, apellido, email, telefono, domicilio] of muestra) {
  await Clientes.crear({ nombre, apellido, email, telefono, domicilio });
}

const ana = (await Clientes.buscar("ana"))[0];
if (ana) {
  await Clientes.crearActividad(ana.id, { descripcion: "Consultar nuevas necesidades", fecha: "2026-10-22" });
  await Clientes.crearActividad(ana.id, { descripcion: "Enviar presupuesto", fecha: "2026-10-16" });
  const llamada = await Clientes.crearActividad(ana.id, { descripcion: "Llamar para seguimiento", fecha: "2026-10-22" });
  const enviada = await Clientes.crearActividad(ana.id, { descripcion: "Enviar presentación", fecha: "2026-10-15" });
  await Clientes.completarActividad(enviada.id);
  const reunion = await Clientes.crearActividad(ana.id, { descripcion: "Primera reunión", fecha: "2026-10-12" });
  await Clientes.completarActividad(reunion.id);
  void llamada;
}

console.log("Datos de ejemplo cargados.");
