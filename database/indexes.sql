DROP INDEX IF EXISTS idx_orden_detalles_producto_id;
CREATE INDEX idx_orden_detalles_producto_id ON orden_detalles(producto_id);


CREATE INDEX idx_orden_detalles_orden_id ON orden_detalles(orden_id);


DROP INDEX IF EXISTS idx_ordenes_created_at;
CREATE INDEX idx_ordenes_created_at ON ordenes(created_at);


DROP INDEX IF EXISTS idx_ordenes_status_createdat;
CREATE INDEX idx_ordenes_status_createdat ON ordenes(status, created_at);


DROP INDEX IF EXISTS idx_productos_categoria_id;
CREATE INDEX idx_productos_categoria_id ON productos(categoria_id);


DROP INDEX IF EXISTS idx_productos_stock;
CREATE INDEX idx_productos_stock ON productos(stock);


DROP INDEX IF EXISTS idx_productos_nombre;
CREATE INDEX idx_productos_nombre ON productos(nombre);


