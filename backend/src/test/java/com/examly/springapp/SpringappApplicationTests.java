package com.examly.springapp;

import com.examly.springapp.dto.RegisterRequest;
import com.examly.springapp.enums.Role;
import com.examly.springapp.exception.InvalidNameException;
import com.examly.springapp.exception.InvalidPhoneException;
import com.examly.springapp.model.User;
import com.examly.springapp.repository.UserRepository;
import com.examly.springapp.service.AuthService;
import com.examly.springapp.service.TimetableService;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.context.TestPropertySource;

import static org.junit.jupiter.api.Assertions.*;

@SpringBootTest(classes = SpringappApplication.class)
@TestPropertySource(properties = {
    "spring.datasource.url=jdbc:h2:mem:schooldb;DB_CLOSE_DELAY=-1;DB_CLOSE_ON_EXIT=FALSE;MODE=MySQL",
    "spring.datasource.driver-class-name=org.h2.Driver",
    "spring.datasource.username=sa",
    "spring.datasource.password=",
    "spring.jpa.hibernate.ddl-auto=create-drop"
})
class SpringappApplicationTests {

	@Autowired
	private AuthService authService;

	@Autowired
	private UserRepository userRepository;

	@Autowired
	private TimetableService timetableService;

	@Test
	void contextLoads() {
		assertNotNull(authService);
		assertNotNull(userRepository);
		assertNotNull(timetableService);
	}

	@Test
	@DisplayName("Test User Registration with Valid Data")
	void testValidUserRegistration() {
		RegisterRequest request = new RegisterRequest(
				"Test Student",
				"teststudent@school.com",
				"9876543299",
				"Password123!",
				Role.STUDENT,
				"STU-999",
				"10-A",
				null,
				null,
				null
		);

		User user = authService.register(request);
		assertNotNull(user.getId());
		assertEquals("Test Student", user.getName());
		assertEquals(Role.STUDENT, user.getRole());
	}

	@Test
	@DisplayName("Test User Registration with Invalid Name (Contains Numbers)")
	void testInvalidNameRegistration() {
		RegisterRequest request = new RegisterRequest(
				"Test Student 123",
				"teststudent2@school.com",
				"9876543299",
				"Password123!",
				Role.STUDENT,
				"STU-998",
				"10-A",
				null,
				null,
				null
		);

		assertThrows(InvalidNameException.class, () -> authService.register(request));
	}

	@Test
	@DisplayName("Test User Registration with Invalid Phone Number Length")
	void testInvalidPhoneRegistration() {
		RegisterRequest request = new RegisterRequest(
				"Test Student",
				"teststudent3@school.com",
				"12345", // invalid length
				"Password123!",
				Role.STUDENT,
				"STU-997",
				"10-A",
				null,
				null,
				null
		);

		assertThrows(InvalidPhoneException.class, () -> authService.register(request));
	}
}
