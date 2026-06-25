# Perfulandia Backend

Backend academico basado en microservicios para un sistema comercial de Perfulandia. El proyecto agrupa APIs de clientes, productos, inventario, ventas, envios, vendedores, gestion de usuarios, reportes, soporte y API Gateway.

## Modulos

```text
perfulandia-backend/
  api-gateway/
  services/
    clientes/
    productos/
    inventario/
    ventas/
    envios/
    vendedores/
    gestion-usuarios/
    reportes/
    soporte-ticket/
```

## Funcionalidades

- Gestion de clientes y usuarios.
- Catalogo de productos.
- Control de inventario.
- Registro de ventas.
- Gestion de envios.
- Gestion de vendedores.
- Reportes.
- Tickets de soporte.
- API Gateway para centralizar acceso a servicios.

## Tecnologias

- Java
- Spring Boot
- Spring Data JPA
- Spring Security
- Maven
- MariaDB
- Swagger/OpenAPI en varios servicios
- JUnit y Mockito en servicios con pruebas

## Notas de consolidacion

Los servicios estaban originalmente en repositorios separados. Se consolidaron en un solo repositorio para que el proyecto se entienda como un sistema completo.

Algunos servicios conservan nombres internos heredados de los proyectos originales. Antes de usar este proyecto como demo ejecutable, conviene revisar:

- Puertos duplicados.
- Nombres de `artifactId`.
- Conexion a base de datos.
- Variables de entorno.
- Un `docker-compose.yml` principal.

## Estado

Proyecto academico en proceso de limpieza para portafolio.
