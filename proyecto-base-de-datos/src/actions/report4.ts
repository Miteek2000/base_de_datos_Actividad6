"use server";

import pool from "@/lib/db";
import { Report4Schema } from "@/server/squemas/report4";

export interface VentaDiaria {
  dia: string;
  num_pedidos: number;
  total_dia: number;
}

export async function getVentasDiarias(rawParams: unknown): Promise<{
  ok: boolean;
  data?: VentaDiaria[];
  totalRecords?: number;
  error?: string;
}> {
  try {
    const { page, pageSize } = Report4Schema.parse(rawParams);
    const offset = (page - 1) * pageSize;

    const query = "SELECT dia, num_pedidos, total_dia FROM ventas_diarias ORDER BY dia DESC LIMIT $1 OFFSET $2";
    const result = await pool.query<VentaDiaria>(query, [pageSize, offset]);

    const countResult = await pool.query("SELECT COUNT(*) FROM ventas_diarias");
    const totalRecords = parseInt(countResult.rows[0].count);


    const data = result.rows.map(row => ({
      ...row,
      num_pedidos: Number(row.num_pedidos),
      total_dia: Number(row.total_dia)
    }));

    return { ok: true, data, totalRecords };
  } catch (err) {
    console.error("Error al mostrar ventas diarias:", err);
    return { ok: false, error: "Error al mostrar ventas diarias" };
  }
}
