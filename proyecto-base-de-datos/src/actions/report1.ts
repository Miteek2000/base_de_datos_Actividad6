"use server";

import pool from "@/lib/db";
import { Report1Schema } from "@/server/squemas/report1";

export interface RankingProducto {
  producto_id: number;
  producto_codigo: string;
  producto_nombre: string;
  categoria_nombre: string;
  unidades_vendidas: number;
  ingresos_totales: number;
  num_ordenes: number;
  ranking_ventas: number;
  porcentaje_ingresos: number;
}

export async function getRankingProductos(rawParams: unknown): Promise<{
  ok: boolean;
  data?: RankingProducto[];
  totalRecords?: number;
  error?: string;
}> {
  try {
    const { page, pageSize, minIngresos } = Report1Schema.parse(rawParams);
    const offset = (page - 1) * pageSize;

    let query = "SELECT * FROM vw_ranking_productos WHERE 1=1";
    const queryParams: any[] = [];
    let paramIndex = 1;

    if (minIngresos !== undefined) {
      query += ` AND ingresos_totales >= $${paramIndex}`;
      queryParams.push(minIngresos);
      paramIndex++;
    }

    query += " ORDER BY ranking_ventas";
    query += ` LIMIT $${paramIndex} OFFSET $${paramIndex + 1}`;
    queryParams.push(pageSize, offset);

    const result = await pool.query<RankingProducto>(query, queryParams);

    let countQuery = "SELECT COUNT(*) FROM vw_ranking_productos WHERE 1=1";
    const countParams: any[] = [];
    if (minIngresos !== undefined) {
      countQuery += " AND ingresos_totales >= $1";
      countParams.push(minIngresos);
    }
    const countResult = await pool.query(countQuery, countParams);
    const totalRecords = parseInt(countResult.rows[0].count);

    const data = result.rows.map(row => ({
      ...row,
      producto_id: Number(row.producto_id),
      unidades_vendidas: Number(row.unidades_vendidas),
      ingresos_totales: Number(row.ingresos_totales),
      num_ordenes: Number(row.num_ordenes),
      ranking_ventas: Number(row.ranking_ventas),
      porcentaje_ingresos: Number(row.porcentaje_ingresos)
    }));

    return { ok: true, data, totalRecords };
  } catch (err) {
    console.error("Error al mostrar ranking de productos:", err);
    return { ok: false, error: "Error al mostrar ranking de productos" };
  }
}
