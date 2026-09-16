package com.examly.springapp.controller;

import com.examly.springapp.enums.Role;
import com.examly.springapp.model.User;
import com.examly.springapp.service.UserService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/users")
@Tag(name = "User Management", description = "Complete CRUD endpoints for user accounts (POST, GET, PUT, DELETE)")
public class UserController {

    private final UserService userService;

    public UserController(UserService userService) {
        this.userService = userService;
    }

    // ==========================================
    // 1. CREATE OPERATION (POST)
    // ==========================================
    @PostMapping
    @Operation(summary = "CREATE - Add a new user account", description = "Creates a new user account with BCrypt password encryption and name/phone validation.")
    public ResponseEntity<User> createUser(@RequestBody User user) {
        User createdUser = userService.createUser(user);
        return new ResponseEntity<>(createdUser, HttpStatus.CREATED);
    }

    // ==========================================
    // 2. READ OPERATIONS (GET)
    // ==========================================
    @GetMapping
    @Operation(summary = "READ - Get all registered users", description = "Retrieves all users across all roles (Admin, Principal, Teacher, Student, Parent).")
    public ResponseEntity<List<User>> getAllUsers() {
        List<User> users = userService.getAllUsers();
        return ResponseEntity.ok(users);}
    @GetMapping("/{id}")
    @Operation(summary = "READ - Get user details by ID", description = "Fetches a specific user profile using unique database ID.")
    public ResponseEntity<User> getUserById(@PathVariable @Parameter(description = "User database ID") Long id) {
        User user = userService.getUserById(id);
        return ResponseEntity.ok(user);}
    @GetMapping("/profile")
    @Operation(summary = "READ - Get current authenticated user profile", description = "Returns details of the currently logged-in user.")
    public ResponseEntity<User> getProfile(Authentication authentication) {
        String email = (authentication != null && authentication.getName() != null) ? authentication.getName() : "admin@school.com";
        User user = userService.getProfile(email);
        return ResponseEntity.ok(user);}
    @GetMapping("/role/{role}")
    @Operation(summary = "READ - Filter users by role", description = "Filters users by role (STUDENT, TEACHER, CLASS_TEACHER, PARENT, PRINCIPAL, ADMIN).")
    public ResponseEntity<List<User>> getUsersByRole(@PathVariable Role role) {
        List<User> users = userService.getUsersByRole(role);
        return ResponseEntity.ok(users);}
    @GetMapping("/teachers")
    @Operation(summary = "READ - Get list of all teaching staff", description = "Returns all teachers and class teachers.")
    public ResponseEntity<List<User>> getAllTeachers() {
        List<User> teachers = userService.getAllTeachers();
        return ResponseEntity.ok(teachers);
    }
    @GetMapping("/students/class/{classSection}")
    @Operation(summary = "READ - Get student roster for a class section", description = "Returns all students enrolled in a grade section (e.g. 10-A).")
    public ResponseEntity<List<User>> getStudentsByClassSection(@PathVariable String classSection) {
        List<User> students = userService.getStudentsByClassSection(classSection);
        return ResponseEntity.ok(students);
    }

    // ==========================================
    // 3. UPDATE OPERATION (PUT)
    // ==========================================
    @PutMapping("/{id}")
    @Operation(summary = "UPDATE - Modify user details by ID", description = "Updates user profile, role, phone, grade band, subject, or hardware device IDs.")
    public ResponseEntity<User> updateUser(@PathVariable Long id, @RequestBody User updateDetails) {
        User updatedUser = userService.updateUser(id, updateDetails);
        return ResponseEntity.ok(updatedUser);
    }

    // ==========================================
    // 4. DELETE OPERATION (DELETE)
    // ==========================================
    @DeleteMapping("/{id}")
    @Operation(summary = "DELETE - Remove a user account by ID", description = "Permanently deletes a user account from the database by ID.")
    public ResponseEntity<Map<String, String>> deleteUser(@PathVariable Long id) {
        userService.deleteUser(id);
        return ResponseEntity.ok(Map.of(
                "message", "User with ID " + id + " has been successfully deleted.",
                "status", "DELETED"
        ));
    }
}
