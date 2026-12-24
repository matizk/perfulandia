# Perfulandia

Sistema comercial para administrar ventas, clientes, productos, inventario, envios y soporte de Perfulandia.

El proyecto esta organizado como una plataforma completa:

- `frontend/`: panel administrativo funcional en HTML, CSS y JavaScript.
- `api-gateway/`: gateway con autenticacion JWT y rutas proxy.
- `services/`: microservicios Spring Boot por dominio.
- `docs/`: arquitectura y endpoints principales.
- `docker-compose.yml`: base de datos MariaDB y Adminer para desarrollo local.

![Panel de Perfulandia](docs/img/dashboard.png)

## Vista general

```text
perfulandia/
  frontend/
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
  docs/
```

## Funcionalidades

- Dashboard comercial con ventas, stock, envios y tickets.
- Catalogo de productos.
- Registro de clientes.
- Registro de ventas con descuento de stock.
- Seguimiento de inventario.
- Seguimiento de envios.
- Gestion de tickets de soporte.
- Backend en microservicios con API Gateway.
- Configuracion local con MariaDB.

## Tecnologias

- Java 17
- Spring Boot
- Spring Data JPA
- Spring Security
- JWT
- Maven
- MariaDB
- HTML, CSS y JavaScript
- Docker Compose

## Ejecutar frontend

El frontend no necesita instalacion. Abre este archivo en el navegador:

```text
frontend/index.html
```

La interfaz funciona con datos locales persistidos en el navegador. Esto permite revisar el flujo completo de la aplicacion aunque el backend no este levantado.

## Ejecutar backend

Requisitos:

- Java 17
- Docker Desktop
- PowerShell

Levantar base de datos y servicios:

```powershell
cd .\perfulandia
.\scripts\start-backend.ps1
```

Detener servicios:

```powershell
.\scripts\stop-backend.ps1
```

Adminer queda disponible en:

```text
http://localhost:8080
```

API Gateway:

```text
http://localhost:8888
```

## Puertos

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

## Pruebas

```powershell
mvn verify
```

Las pruebas usan una base H2 en memoria, por lo que no necesitan MariaDB. GitHub Actions las ejecuta en cada cambio.

## Documentacion

- [Arquitectura](docs/architecture.md)
- [Endpoints principales](docs/api-endpoints.md)
