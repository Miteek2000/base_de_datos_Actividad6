"use server";

import pool from "@/lib/db";
import { Report3Schema } from "@/server/squemas/report3";

export interface ProductoPopular {
  id: number;
  nombre: string;
  total_vendido: number;
}

export async function getProductosPopulares(rawParams: unknown): Promise<{
  ok: boolean;
  data?: ProductoPopular[];
  totalRecords?: number;
  error?: string;
}> {
  try {
    const { page, pageSize } = Report3Schema.parse(rawParams);
    const offset = (page - 1) * pageSize;

    const query = "SELECT id, nombre, total_vendido FROM productos_populares ORDER BY total_vendido DESC LIMIT $1 OFFSET $2";
    const result = await pool.query<ProductoPopular>(query, [pageSize, offset]);

    const countResult = await pool.query("SELECT COUNT(*) FROM productos_populares");
    const totalRecords = parseInt(countResult.rows[0].count);


    const data = result.rows.map(row => ({
      ...row,
      id: Number(row.id),
      total_vendido: Number(row.total_vendido)
    }));

    return { ok: true, data, totalRecords };
  } catch (err) {
    console.error("Error al mostrar productos populares:", err);
    return { ok: false, error: "Error al mostrar productos populares" };
  }
}
