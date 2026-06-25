# Endpoints principales

## API Gateway

Base local:

```text
http://localhost:8888
```

| Recurso | Ruta gateway |
| --- | --- |
| Ping | `GET /api/ping` |
| Login | `POST /api/auth/login` |
| Clientes | `/api/proxy/clientes` |
| Productos | `/api/proxy/productos` |
| Usuarios | `/api/proxy/usuarios` |
| Ventas | `/api/proxy/ventas` |
| Inventario | `/api/proxy/inventario` |
| Envios | `/api/proxy/envios` |
| Vendedores | `/api/proxy/vendedores` |
| Soporte | `/api/proxy/soporte` |

## Servicios

| Servicio | Base local |
| --- | --- |
| Clientes | `http://localhost:8081/api/clientes` |
| Productos | `http://localhost:8082/api/productos` |
| Inventario | `http://localhost:8083/api/inventario` |
| Ventas | `http://localhost:8084/api/ventas` |
| Envios | `http://localhost:8085/api/v1/envios` |
| Vendedores | `http://localhost:8086/api/vendedores` |
| Gestion de usuarios | `http://localhost:8087/api/v1/usuarios` |
| Soporte | `http://localhost:8089/api/ticket-soporte` |

Los servicios que incluyen Springdoc exponen Swagger UI en:

```text
/swagger-ui/index.html
```
