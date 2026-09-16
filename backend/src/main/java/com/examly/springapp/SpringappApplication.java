package com.examly.springapp;

import com.examly.springapp.config.DatabaseBootstrapper;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class SpringappApplication {

	public static void main(String[] args) {
		DatabaseBootstrapper.ensureDatabaseAvailable();
		SpringApplication.run(SpringappApplication.class, args);
	}

}
