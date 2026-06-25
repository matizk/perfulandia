# Arquitectura

Perfulandia esta organizado como un sistema comercial con frontend administrativo y backend por microservicios.

```text
frontend/
  Interfaz operativa para catalogo, clientes, ventas, inventario, envios y soporte.

api-gateway/
  Punto central para autenticacion y acceso a servicios.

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

## Puertos locales

| Modulo | Puerto |
| --- | ---: |
| API Gateway | 8888 |
| Clientes | 8081 |
| Productos | 8082 |
| Inventario | 8083 |
| Ventas | 8084 |
| Envios | 8085 |
| Vendedores | 8086 |
| Gestion de usuarios | 8087 |
| Reportes | 8088 |
| Soporte | 8089 |
| Adminer | 8080 |
| MariaDB | 3306 |

## Base de datos

Todos los servicios usan la base `perfulandia`. Las credenciales locales por defecto son:

```text
usuario: perfulandia
password: perfulandia
```

Las configuraciones aceptan variables de entorno para cambiar credenciales o URL sin editar codigo.
