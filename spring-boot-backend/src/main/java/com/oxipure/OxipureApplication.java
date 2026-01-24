package com.oxipure;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.data.jpa.repository.config.EnableJpaAuditing;

@SpringBootApplication
@EnableJpaAuditing
public class OxipureApplication {

    public static void main(String[] args) {
        SpringApplication.run(OxipureApplication.class, args);
    }
}
