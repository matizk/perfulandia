package com.gateway.redireccion.operaciones;

import com.gateway.redireccion.ProxyForwarder;
import jakarta.servlet.http.HttpServletRequest;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpHeaders;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestHeader;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequiredArgsConstructor
public class OperacionesProxyController {

    private final ProxyForwarder proxyForwarder;

    @Value("${perfulandia.services.inventario-url}")
    private String inventarioServiceUrl;

    @Value("${perfulandia.services.ventas-url}")
    private String ventasServiceUrl;

    @Value("${perfulandia.services.envios-url}")
    private String enviosServiceUrl;

    @Value("${perfulandia.services.vendedores-url}")
    private String vendedoresServiceUrl;

    @Value("${perfulandia.services.soporte-url}")
    private String soporteServiceUrl;

    @RequestMapping(value = {"/api/proxy/inventario", "/api/proxy/inventario/**"}, method = {RequestMethod.GET, RequestMethod.POST, RequestMethod.PUT, RequestMethod.DELETE})
    public ResponseEntity<?> proxyInventario(HttpServletRequest request,
                                             @RequestBody(required = false) String body,
                                             @RequestHeader HttpHeaders headers) {
        return proxyForwarder.forward(request, body, headers,
                "/api/proxy/inventario", inventarioServiceUrl, "/api/inventario");
    }

    @RequestMapping(value = {"/api/proxy/ventas", "/api/proxy/ventas/**"}, method = {RequestMethod.GET, RequestMethod.POST, RequestMethod.PUT, RequestMethod.DELETE})
    public ResponseEntity<?> proxyVentas(HttpServletRequest request,
                                         @RequestBody(required = false) String body,
                                         @RequestHeader HttpHeaders headers) {
        return proxyForwarder.forward(request, body, headers,
                "/api/proxy/ventas", ventasServiceUrl, "/api/ventas");
    }

    @RequestMapping(value = {"/api/proxy/envios", "/api/proxy/envios/**"}, method = {RequestMethod.GET, RequestMethod.POST, RequestMethod.PUT, RequestMethod.DELETE})
    public ResponseEntity<?> proxyEnvios(HttpServletRequest request,
                                         @RequestBody(required = false) String body,
                                         @RequestHeader HttpHeaders headers) {
        return proxyForwarder.forward(request, body, headers,
                "/api/proxy/envios", enviosServiceUrl, "/api/v1/envios");
    }

    @RequestMapping(value = {"/api/proxy/vendedores", "/api/proxy/vendedores/**"}, method = {RequestMethod.GET, RequestMethod.POST, RequestMethod.PUT, RequestMethod.DELETE})
    public ResponseEntity<?> proxyVendedores(HttpServletRequest request,
                                             @RequestBody(required = false) String body,
                                             @RequestHeader HttpHeaders headers) {
        return proxyForwarder.forward(request, body, headers,
                "/api/proxy/vendedores", vendedoresServiceUrl, "/api/vendedores");
    }

    @RequestMapping(value = {"/api/proxy/soporte", "/api/proxy/soporte/**"}, method = {RequestMethod.GET, RequestMethod.POST, RequestMethod.PUT, RequestMethod.DELETE})
    public ResponseEntity<?> proxySoporte(HttpServletRequest request,
                                          @RequestBody(required = false) String body,
                                          @RequestHeader HttpHeaders headers) {
        return proxyForwarder.forward(request, body, headers,
                "/api/proxy/soporte", soporteServiceUrl, "/api/ticket-soporte");
    }
}
