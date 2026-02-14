import { getRankingProductos } from "@/actions/report1";

export const dynamic = 'force-dynamic';

export default async function Reporte1({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const params = await searchParams;
  const result = await getRankingProductos(params);

  if (!result.ok || !result.data || result.totalRecords === undefined) {
    return (
      <main className="main-container">
        <div className="page-header">
          <h1 className="page-title">Error</h1>
          <p className="page-description">{result.error || "Error al cargar los datos"}</p>
        </div>
      </main>
    );
  }

  const rows = result.data;
  const totalRecords = result.totalRecords;
  
  const page = Number(params.page) || 1;
  const pageSize = Number(params.pageSize) || 20;
  const minIngresos = params.minIngresos ? Number(params.minIngresos) : undefined;
  const totalPages = Math.ceil(totalRecords / pageSize);

  const totalIngresos = rows.reduce((acc, row) => acc + Number(row.ingresos_totales), 0);
  const topProducto = rows.length > 0 ? rows[0] : null;

  return (
    <main className="main-container">
      <div className="page-header">
        <h1 className="page-title">Ranking de Productos Más Vendidos</h1>
        <p className="page-description">Productos ordenados por volumen de ventas e ingresos totales generados.</p>
      </div>

      {}
      <form method="get" className="kpi-container filter-form">
        <div className="kpi-item filter-field">
          <label htmlFor="minIngresos" className="kpi-label">Ingresos Mínimos ($)</label>
          <input
            type="number"
            id="minIngresos"
            name="minIngresos"
            defaultValue={minIngresos}
            min="0"
            step="100"
            className="filter-input"
          />
        </div>
        <div className="kpi-item filter-field">
          <label htmlFor="pageSize" className="kpi-label">Resultados por página</label>
          <select
            id="pageSize"
            name="pageSize"
            defaultValue={pageSize}
            className="filter-select"
          >
            <option value="10">10</option>
            <option value="20">20</option>
            <option value="50">50</option>
            <option value="100">100</option>
          </select>
        </div>
        <div className="kpi-item filter-actions">
          <button
            type="submit"
            className="filter-button"
          >
            Filtrar
          </button>
        </div>
      </form>

      {}
      <div className="kpi-container">
        <div className="kpi-item">
          <p className="kpi-label">Total de Ingresos (página actual)</p>
          <p className="kpi-value">${totalIngresos.toLocaleString()}</p>
        </div>
        {topProducto && (
          <div className="kpi-item">
            <p className="kpi-label">Producto Top: {topProducto.producto_nombre}</p>
            <p className="kpi-value">${topProducto.ingresos_totales.toLocaleString()}</p>
          </div>
        )}
        <div className="kpi-item">
          <p className="kpi-label">Total de registros</p>
          <p className="kpi-value">{totalRecords.toLocaleString()}</p>
        </div>
      </div>

      <table className="report-table">
        <thead>
          <tr>
            <th>Ranking</th>
            <th>Código</th>
            <th>Producto</th>
            <th>Categoría</th>
            <th className="table-center">Unidades</th>
            <th className="table-right">Ingresos</th>
            <th className="table-center">Órdenes</th>
            <th className="table-right">% Ing.</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.producto_id}>
              <td>{row.ranking_ventas}</td>
              <td>{row.producto_codigo}</td>
              <td>{row.producto_nombre}</td>
              <td>{row.categoria_nombre}</td>
              <td className="table-center">{row.unidades_vendidas}</td>
              <td className="table-right">${row.ingresos_totales.toLocaleString()}</td>
              <td className="table-center">{row.num_ordenes}</td>
              <td className="table-right">{Number(row.porcentaje_ingresos).toFixed(2)}%</td>
            </tr>
          ))}
        </tbody>
      </table>

      {}
      <div className="pagination">
        {page > 1 && (
          <a
            href={`?page=${page - 1}&pageSize=${pageSize}${minIngresos !== undefined ? `&minIngresos=${minIngresos}` : ''}`}
            className="pagination-link"
          >
            ← Anterior
          </a>
        )}
        <span className="pagination-info">
          Página {page} de {totalPages}
        </span>
        {page < totalPages && (
          <a
            href={`?page=${page + 1}&pageSize=${pageSize}${minIngresos !== undefined ? `&minIngresos=${minIngresos}` : ''}`}
            className="pagination-link"
          >
            Siguiente →
          </a>
        )}
      </div>
    </main>
  );
}
