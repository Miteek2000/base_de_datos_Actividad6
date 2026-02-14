import { getCategoriasValor } from '@/actions/report5';

export const dynamic = 'force-dynamic';

export default async function Reporte5({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const params = await searchParams;
  const result = await getCategoriasValor(params);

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

  const totalCategorias = rows.reduce((acc, row) => acc + row.total_categoria, 0);
  const categoriaTop = rows.length > 0 ? rows[0] : null;

  return (
    <main className="main-container">
      <div className="page-header">
        <h1 className="page-title">Valor Total por Categoría</h1>
        <p className="page-description">Distribución del valor total de ventas por categoría de productos para análisis de rentabilidad.</p>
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
            <option value="5">5</option>
            <option value="10">10</option>
            <option value="20">20</option>
          </select>
        </div>
        <div className="kpi-item filter-actions">
          <button type="submit" className="filter-button">Filtrar</button>
        </div>
      </form>

      <div className="kpi-container">
        <div className="kpi-item">
          <p className="kpi-label">Valor Total Categorías (página actual)</p>
          <p className="kpi-value">${totalCategorias.toLocaleString()}</p>
        </div>
        {categoriaTop && (
          <div className="kpi-item">
            <p className="kpi-label">Categoría Top: {categoriaTop.categoria}</p>
            <p className="kpi-value">${categoriaTop.total_categoria.toLocaleString()}</p>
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
            <th>Categoría</th>
            <th className="table-right">Valor Total</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.categoria}>
              <td>{row.categoria}</td>
              <td className="table-right">${row.total_categoria.toLocaleString()}</td>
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