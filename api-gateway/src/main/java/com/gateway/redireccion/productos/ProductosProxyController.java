package com.gateway.redireccion.productos;

import com.gateway.jwt.service.JwtService;
import com.gateway.redireccion.ProxyForwarder;
import jakarta.servlet.http.HttpServletRequest;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpMethod;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestHeader;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/proxy/productos")
@RequiredArgsConstructor
public class ProductosProxyController {

    private final ProxyForwarder proxyForwarder;
    private final JwtService jwtService;

    @Value("${perfulandia.services.productos-url}")
    private String productosServiceUrl;

    @RequestMapping(value = "/**", method = {RequestMethod.GET, RequestMethod.POST, RequestMethod.PUT, RequestMethod.DELETE})
    public ResponseEntity<?> proxyProductos(HttpServletRequest request,
                                            @RequestBody(required = false) String body,
                                            @RequestHeader HttpHeaders headers) {
        if (HttpMethod.DELETE.matches(request.getMethod()) && !isAdmin(headers)) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN)
                    .contentType(MediaType.APPLICATION_JSON)
                    .body("{\"error\":\"Solo admin puede eliminar productos\"}");
        }

        return proxyForwarder.forward(request, body, headers,
                "/api/proxy/productos", productosServiceUrl, "/api/productos");
    }

    private boolean isAdmin(HttpHeaders headers) {
        String authHeader = headers.getFirst(HttpHeaders.AUTHORIZATION);
        if (authHeader == null || !authHeader.startsWith("Bearer ")) {
            return false;
        }
        String token = authHeader.replace("Bearer ", "");
        String role = jwtService.extractClaim(token, claims -> claims.get("rol", String.class));
        return "admin".equalsIgnoreCase(role);
    }
}
