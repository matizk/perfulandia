package com.gateway.redireccion.gestion;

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
@RequestMapping("/api/proxy/usuarios")
@RequiredArgsConstructor
public class GestionProxyController {

    private final ProxyForwarder proxyForwarder;
    private final JwtService jwtService;

    @Value("${perfulandia.services.usuarios-url}")
    private String usuariosServiceUrl;

    @RequestMapping(value = "/**", method = {RequestMethod.GET, RequestMethod.POST, RequestMethod.PUT, RequestMethod.DELETE})
    public ResponseEntity<?> proxyUsuarios(HttpServletRequest request,
                                           @RequestBody(required = false) String body,
                                           @RequestHeader HttpHeaders headers) {
        if ((HttpMethod.DELETE.matches(request.getMethod()) || HttpMethod.PUT.matches(request.getMethod())) && !isAdmin(headers)) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN)
                    .contentType(MediaType.APPLICATION_JSON)
                    .body("{\"error\":\"Solo admin puede modificar usuarios\"}");
        }

        return proxyForwarder.forward(request, body, headers,
                "/api/proxy/usuarios", usuariosServiceUrl, "/api/v1/usuarios");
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
