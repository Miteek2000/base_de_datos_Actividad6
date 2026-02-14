"use server";

import pool from "@/lib/db";
import { Report5Schema } from "@/server/squemas/report5";

export interface CategoriaValor {
  categoria: string;
  total_categoria: number;
}

export async function getCategoriasValor(rawParams: unknown): Promise<{
  ok: boolean;
  data?: CategoriaValor[];
  totalRecords?: number;
  error?: string;
}> {
  try {
    const { page, pageSize } = Report5Schema.parse(rawParams);
    const offset = (page - 1) * pageSize;

    const query = "SELECT categoria, total_categoria FROM categoria_valor ORDER BY total_categoria DESC LIMIT $1 OFFSET $2";
    const result = await pool.query<CategoriaValor>(query, [pageSize, offset]);

    const countResult = await pool.query("SELECT COUNT(*) FROM categoria_valor");
    const totalRecords = parseInt(countResult.rows[0].count);


    const data = result.rows.map(row => ({
      ...row,
      total_categoria: Number(row.total_categoria)
    }));

    return { ok: true, data, totalRecords };
  } catch (err) {
    console.error("Error al mostrar categorías por valor:", err);
    return { ok: false, error: "Error al mostrar categorías por valor" };
  }
}
