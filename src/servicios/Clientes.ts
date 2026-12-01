import { and, asc, eq, like, or, sql } from "drizzle-orm";
import { db } from "../db/index.js";
import { actividades, clientes } from "../db/schema.js";

export type DatosCliente = {
  nombre: string;
  apellido?: string;
  telefono?: string;
  email: string;
  domicilio?: string;
  direccion?: string;
};

export type DatosActividad = {
  descripcion: string;
  fecha?: string | null;
};

export class Clientes {
  static async listar(busqueda = "") {
    const termino = `%${busqueda.trim().toLowerCase()}%`;
    const consulta = db.select().from(clientes).orderBy(asc(clientes.nombre), asc(clientes.apellido));

    if (!busqueda.trim()) return consulta.all();
    return consulta.where(or(
      like(sql<string>`lower(cast(${clientes.id} as text))`, termino),
      like(sql<string>`lower(${clientes.nombre})`, termino),
      like(sql<string>`lower(${clientes.apellido})`, termino),
      like(sql<string>`lower(${clientes.telefono})`, termino),
      like(sql<string>`lower(${clientes.email})`, termino),
      like(sql<string>`lower(${clientes.domicilio})`, termino),
    )).all();
  }

  static buscar(busqueda = "") {
    return Clientes.listar(busqueda);
  }

  static async obtenerPorId(id: number) {
    const filas = await db.select().from(clientes).where(eq(clientes.id, id)).limit(1);
    return filas[0] ?? null;
  }

  static async crear(datos: DatosCliente) {
    const nombre = (datos.nombre ?? "").trim();
    const email = (datos.email ?? "").trim().toLowerCase();
    if (!nombre || !email) throw new Error("Nombre y email son obligatorios.");

    const repetido = await db.select({ id: clientes.id }).from(clientes).where(eq(clientes.email, email)).limit(1);
    if (repetido.length) throw new Error("Ya existe un cliente con ese email.");

    const filas = await db.insert(clientes).values({
      nombre,
      apellido: (datos.apellido ?? "").trim(),
      telefono: (datos.telefono ?? "").trim(),
      email,
      domicilio: (datos.domicilio ?? datos.direccion ?? "").trim(),
    }).returning();
    return filas[0];
  }

  static async actualizar(id: number, datos: Partial<DatosCliente>) {
    const actual = await Clientes.obtenerPorId(id);
    if (!actual) return null;

    const valores: Partial<typeof clientes.$inferInsert> = {};
    if (datos.nombre !== undefined) {
      valores.nombre = datos.nombre.trim();
      if (!valores.nombre) throw new Error("El nombre no puede estar vacío.");
    }
    if (datos.apellido !== undefined) valores.apellido = datos.apellido.trim();
    if (datos.telefono !== undefined) valores.telefono = datos.telefono.trim();
    if (datos.domicilio !== undefined || datos.direccion !== undefined) {
      valores.domicilio = (datos.domicilio ?? datos.direccion ?? "").trim();
    }
    if (datos.email !== undefined) {
      const email = datos.email.trim().toLowerCase();
      if (!email) throw new Error("El email no puede estar vacío.");
      const repetido = await db.select({ id: clientes.id }).from(clientes)
        .where(and(eq(clientes.email, email), sql`${clientes.id} <> ${id}`)).limit(1);
      if (repetido.length) throw new Error("Ya existe un cliente con ese email.");
      valores.email = email;
    }
    if (!Object.keys(valores).length) return actual;

    const filas = await db.update(clientes).set(valores).where(eq(clientes.id, id)).returning();
    return filas[0] ?? null;
  }

  static async eliminar(id: number) {
    const filas = await db.delete(clientes).where(eq(clientes.id, id)).returning();
    return filas[0] ?? null;
  }

  static async listarActividades(clienteId: number) {
    return db.select().from(actividades)
      .where(eq(actividades.clienteId, clienteId))
      .orderBy(sql`case when ${actividades.estado} = 'pendiente' then 0 else 1 end`, asc(actividades.fechaCreacion))
      .all();
  }

  static async crearActividad(clienteId: number, datos: DatosActividad) {
    if (!await Clientes.obtenerPorId(clienteId)) throw new Error("CLIENTE_NO_ENCONTRADO");
    const descripcion = datos.descripcion?.trim();
    if (!descripcion) throw new Error("La descripción es obligatoria.");
    const filas = await db.insert(actividades).values({
      clienteId,
      descripcion,
      estado: "pendiente",
      fecha: datos.fecha?.trim() || null,
      fechaCreacion: new Date(),
    }).returning();
    return filas[0];
  }

  static async obtenerActividad(id: number) {
    const filas = await db.select().from(actividades).where(eq(actividades.id, id)).limit(1);
    return filas[0] ?? null;
  }

  static async actualizarActividad(id: number, datos: DatosActividad) {
    const actual = await Clientes.obtenerActividad(id);
    if (!actual) return null;
    if (actual.estado === "completa") throw new Error("ACTIVIDAD_COMPLETADA");

    const descripcion = datos.descripcion?.trim();
    if (!descripcion) throw new Error("La descripción es obligatoria.");
    const filas = await db.update(actividades).set({
      descripcion,
      fecha: datos.fecha?.trim() || null,
    }).where(eq(actividades.id, id)).returning();
    return filas[0] ?? null;
  }

  static async completarActividad(id: number) {
    const actual = await Clientes.obtenerActividad(id);
    if (!actual) return null;
    if (actual.estado === "completa") return actual;
    const filas = await db.update(actividades).set({
      estado: "completa",
      fechaCompletada: new Date(),
    }).where(eq(actividades.id, id)).returning();
    return filas[0] ?? null;
  }

  static async eliminarActividad(id: number) {
    const actual = await Clientes.obtenerActividad(id);
    if (!actual) return null;
    if (actual.estado === "completa") throw new Error("ACTIVIDAD_COMPLETADA");
    const filas = await db.delete(actividades).where(eq(actividades.id, id)).returning();
    return filas[0] ?? null;
  }
}
