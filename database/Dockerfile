FROM postgres:16-alpine

LABEL maintainer="Base de Datos Proyecto"
LABEL description="PostgreSQL con schema, vistas, índices y roles preconfigurados"

COPY schema.sql /docker-entrypoint-initdb.d/01-schema.sql
COPY migrate.sql /docker-entrypoint-initdb.d/02-migrate.sql
COPY seed.sql /docker-entrypoint-initdb.d/03-seed.sql
COPY indexes.sql /docker-entrypoint-initdb.d/04-indexes.sql
COPY reports.vw.sql /docker-entrypoint-initdb.d/05-reports.sql
COPY roles.sql /docker-entrypoint-initdb.d/06-roles.sql
COPY verify.sql /docker-entrypoint-initdb.d/07-verify.sql

EXPOSE 5432