"use server";

import pool from "@/lib/db";
import { Report2Schema } from "@/server/squemas/report2";

export interface ClienteResumen {
  id_cliente: number;
  nombre: string;
  num_pedidos: number;
  total_gastado: number;
}

export async function getClientesResumen(rawParams: unknown): Promise<{
  ok: boolean;
  data?: ClienteResumen[];
  totalRecords?: number;
  error?: string;
}> {
  try {
    const { page, pageSize, minGastado, minPedidos } = Report2Schema.parse(rawParams);
    const offset = (page - 1) * pageSize;

    let query = "SELECT id_cliente, nombre, num_pedidos, total_gastado FROM clientes_resumen WHERE 1=1";
    const queryParams: any[] = [];
    let paramIndex = 1;

    if (minGastado !== undefined) {
      query += ` AND total_gastado >= $${paramIndex}`;
      queryParams.push(minGastado);
      paramIndex++;
    }

    if (minPedidos !== undefined) {
      query += ` AND num_pedidos >= $${paramIndex}`;
      queryParams.push(minPedidos);
      paramIndex++;
    }

    query += " ORDER BY total_gastado DESC";
    query += ` LIMIT $${paramIndex} OFFSET $${paramIndex + 1}`;
    queryParams.push(pageSize, offset);

    const result = await pool.query<ClienteResumen>(query, queryParams);

    let countQuery = "SELECT COUNT(*) FROM clientes_resumen WHERE 1=1";
    const countParams: any[] = [];
    let countParamIndex = 1;

    if (minGastado !== undefined) {
      countQuery += ` AND total_gastado >= $${countParamIndex}`;
      countParams.push(minGastado);
      countParamIndex++;
    }

    if (minPedidos !== undefined) {
      countQuery += ` AND num_pedidos >= $${countParamIndex}`;
      countParams.push(minPedidos);
    }

    const countResult = await pool.query(countQuery, countParams);
    const totalRecords = parseInt(countResult.rows[0].count);

    
    const data = result.rows.map(row => ({
      ...row,
      id_cliente: Number(row.id_cliente),
      num_pedidos: Number(row.num_pedidos),
      total_gastado: Number(row.total_gastado)
    }));

    return { ok: true, data, totalRecords };
  } catch (err) {
    console.error("Error al mostrar resumen de clientes:", err);
    return { ok: false, error: "Error al mostrar resumen de clientes" };
  }
}
