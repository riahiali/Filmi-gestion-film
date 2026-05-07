package tn.esprit.filmi.apigateway;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

import org.springframework.cloud.gateway.route.RouteLocator;
import org.springframework.cloud.gateway.route.builder.RouteLocatorBuilder;
import org.springframework.context.annotation.Bean;

@SpringBootApplication
public class ApiGatewayApplication {

    public static void main(String[] args) {
        SpringApplication.run(ApiGatewayApplication.class, args);
    }

    @Bean
    public RouteLocator customRouteLocator(RouteLocatorBuilder builder) {
        return builder.routes()
                .route("film-service", r -> r
                        .path("/films", "/films/**")
                        .uri("lb://filmi"))
                .route("reservation-service", r -> r
                        .path("/reservation-service/**")
                        .filters(f -> f.rewritePath("/reservation-service/(?<segment>.*)", "/${segment}"))
                        .uri("lb://reservation-service"))
                .route("paiement-service", r -> r
                        .path("/api/paiements", "/api/paiements/**")
                        .uri("lb://paiement-service"))
                .build();
    }
}
