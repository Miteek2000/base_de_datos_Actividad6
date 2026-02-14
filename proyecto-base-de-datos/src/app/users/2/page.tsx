import { getClientesResumen } from '@/actions/report2';

export const dynamic = 'force-dynamic';

export default async function Reporte2({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const params = await searchParams;
  const result = await getClientesResumen(params);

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
  const minGastado = params.minGastado ? Number(params.minGastado) : undefined;
  const minPedidos = params.minPedidos ? Number(params.minPedidos) : undefined;
  const totalPages = Math.ceil(totalRecords / pageSize);

  const totalGastado = rows.reduce((acc, row) => acc + Number(row.total_gastado), 0);
  const promedioPorCliente = rows.length > 0 ? totalGastado / rows.length : 0;
  const topCliente = rows.length > 0 ? rows[0] : null;

  return (
    <main className="main-container">
      <div className="page-header">
        <h1 className="page-title">Resumen de Clientes</h1>
        <p className="page-description">Análisis detallado de clientes identificando aquellos con mayor valor y frecuencia de compra.</p>
      </div>

      {}
      <form method="get" className="kpi-container filter-form">
        <div className="kpi-item filter-field">
          <label htmlFor="minGastado" className="kpi-label">Gasto Mínimo ($)</label>
          <input
            type="number"
            id="minGastado"
            name="minGastado"
            defaultValue={minGastado}
            min="0"
            step="100"
            className="filter-input"
          />
        </div>
        <div className="kpi-item filter-field">
          <label htmlFor="minPedidos" className="kpi-label">Pedidos Mínimos</label>
          <input
            type="number"
            id="minPedidos"
            name="minPedidos"
            defaultValue={minPedidos}
            min="0"
            step="1"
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
          <p className="kpi-label">Total Gastado (página actual)</p>
          <p className="kpi-value">${totalGastado.toLocaleString()}</p>
        </div>
        <div className="kpi-item">
          <p className="kpi-label">Promedio por Cliente</p>
          <p className="kpi-value">${promedioPorCliente.toLocaleString()}</p>
        </div>
        {topCliente && (
          <div className="kpi-item">
            <p className="kpi-label">Cliente Top: {topCliente.nombre}</p>
            <p className="kpi-value">${topCliente.total_gastado.toLocaleString()}</p>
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
            <th className="table-center">ID Cliente</th>
            <th>Nombre</th>
            <th className="table-center">Número de Pedidos</th>
            <th className="table-right">Total Gastado</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.id_cliente}>
              <td className="table-center">{row.id_cliente}</td>
              <td>{row.nombre}</td>
              <td className="table-center">{row.num_pedidos}</td>
              <td className="table-right">${row.total_gastado.toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {}
      <div className="pagination">
        {page > 1 && (
          <a
            href={`?page=${page - 1}&pageSize=${pageSize}${minGastado !== undefined ? `&minGastado=${minGastado}` : ''}${minPedidos !== undefined ? `&minPedidos=${minPedidos}` : ''}`}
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
            href={`?page=${page + 1}&pageSize=${pageSize}${minGastado !== undefined ? `&minGastado=${minGastado}` : ''}${minPedidos !== undefined ? `&minPedidos=${minPedidos}` : ''}`}
            className="pagination-link"
          >
            Siguiente →
          </a>
        )}
      </div>
    </main>
  );
}