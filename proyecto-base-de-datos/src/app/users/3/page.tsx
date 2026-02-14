import { getProductosPopulares } from '@/actions/report3';

export const dynamic = 'force-dynamic';

export default async function Reporte3({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const params = await searchParams;
  const result = await getProductosPopulares(params);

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
  const totalPages = Math.ceil(totalRecords / pageSize);

  const totalUnidades = rows.reduce((acc, row) => acc + row.total_vendido, 0);
  const productoPopular = rows.length > 0 ? rows[0] : null;

  return (
    <main className="main-container">
      <div className="page-header">
        <h1 className="page-title">Productos Más Populares</h1>
        <p className="page-description">Productos clasificados por cantidad total vendida en el período analizado.</p>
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
            <option value="20">20</option>
            <option value="50">50</option>
          </select>
        </div>
        <div className="kpi-item filter-actions">
          <button type="submit" className="filter-button">Filtrar</button>
        </div>
      </form>

      <div className="kpi-container">
        <div className="kpi-item">
          <p className="kpi-label">Total Unidades Vendidas (página actual)</p>
          <p className="kpi-value">{totalUnidades.toLocaleString()}</p>
        </div>
        {productoPopular && (
          <div className="kpi-item">
            <p className="kpi-label">Producto Top: {productoPopular.nombre}</p>
            <p className="kpi-value">{productoPopular.total_vendido.toLocaleString()}</p>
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
            <th className="table-center">ID Producto</th>
            <th>Nombre Producto</th>
            <th className="table-right">Total Vendido</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.id}>
              <td className="table-center">{row.id}</td>
              <td>{row.nombre}</td>
              <td className="table-right">{row.total_vendido.toLocaleString()}</td>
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
        