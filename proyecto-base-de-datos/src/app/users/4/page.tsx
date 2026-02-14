import { getVentasDiarias } from '@/actions/report4';

export const dynamic = 'force-dynamic';

export default async function Reporte4({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const params = await searchParams;
  const result = await getVentasDiarias(params);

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
  const pageSize = Number(params.pageSize) || 30;
  const totalPages = Math.ceil(totalRecords / pageSize);

  const totalVentas = rows.reduce((acc, row) => acc + row.total_dia, 0);
  const totalPedidos = rows.reduce((acc, row) => acc + row.num_pedidos, 0);
  const promedioVentas = rows.length > 0 ? totalVentas / rows.length : 0;

  return (
    <main className="main-container">
      <div className="page-header">
        <h1 className="page-title">Ventas Diarias Últimos 30 Días</h1>
        <p className="page-description">Tendencia de ventas diarias mostrando volumen de pedidos y totales generados en cada día.</p>
      </div>

      {}
      <form method="get" className="kpi-container filter-form">
        <div className="kpi-item filter-field">
          <label htmlFor="pageSize" className="kpi-label">Resultados por página</label>
          <select
            id="pageSize"
            name="pageSize"
            defaultValue={pageSize}
            className="filter-select"
          >
            <option value="10">10</option>
            <option value="30">30</option>
            <option value="60">60</option>
          </select>
        </div>
        <div className="kpi-item filter-actions">
          <button type="submit" className="filter-button">Filtrar</button>
        </div>
      </form>

      <div className="kpi-container">
        <div className="kpi-item">
          <p className="kpi-label">Total Ventas (página actual)</p>
          <p className="kpi-value">${totalVentas.toLocaleString()}</p>
        </div>
        <div className="kpi-item">
          <p className="kpi-label">Promedio Diario</p>
          <p className="kpi-value">${promedioVentas.toLocaleString()}</p>
        </div>
        <div className="kpi-item">
          <p className="kpi-label">Total Pedidos</p>
          <p className="kpi-value">{totalPedidos.toLocaleString()}</p>
        </div>
        <div className="kpi-item">
          <p className="kpi-label">Total de registros</p>
          <p className="kpi-value">{totalRecords.toLocaleString()}</p>
        </div>
      </div>

      <table className="report-table">
        <thead>
          <tr>
            <th>Fecha</th>
            <th className="table-center">Número de Pedidos</th>
            <th className="table-right">Total del Día</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row, index) => (
            <tr key={index}>
              <td>{new Date(row.dia).toLocaleDateString()}</td>
              <td className="table-center">{row.num_pedidos}</td>
              <td className="table-right">${row.total_dia.toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {}
      <div className="pagination">
        {page > 1 && (
          <a
            href={`?page=${page - 1}&pageSize=${pageSize}`}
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
            href={`?page=${page + 1}&pageSize=${pageSize}`}
            className="pagination-link"
          >
            Siguiente →
          </a>
        )}
      </div>
    </main>
  );
}