package com.nexus.taskmanager.controller;

import com.nexus.taskmanager.entity.*;
import com.nexus.taskmanager.exception.ResourceNotFoundException;
import com.nexus.taskmanager.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.*;

@RestController
@RequestMapping("/api/admin")
@RequiredArgsConstructor
@PreAuthorize("hasRole('ADMIN')")
public class AdminController {

    private final UserRepository userRepository;
    private final TaskRepository taskRepository;

    @GetMapping("/users")
    public ResponseEntity<List<Map<String, Object>>> getAllUsers() {
        List<User> users = userRepository.findAll();
        List<Map<String, Object>> result = users.stream().map(u -> {
            Map<String, Object> map = new LinkedHashMap<>();
            map.put("id", u.getId());
            map.put("fullName", u.getFullName());
            map.put("email", u.getEmail());
            map.put("role", u.getRole().name());
            map.put("active", u.isActive());
            map.put("createdAt", u.getCreatedAt());
            map.put("lastLogin", u.getLastLogin());
            return map;
        }).toList();
        return ResponseEntity.ok(result);
    }

    @PutMapping("/users/{id}/role")
    public ResponseEntity<Map<String, String>> updateUserRole(
            @PathVariable Long id,
            @RequestParam Role role) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));
        user.setRole(role);
        userRepository.save(user);
        return ResponseEntity.ok(Map.of("message", "Role updated to " + role.name()));
    }

    @PutMapping("/users/{id}/toggle-active")
    public ResponseEntity<Map<String, Object>> toggleUserActive(@PathVariable Long id) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));
        user.setActive(!user.isActive());
        userRepository.save(user);
        return ResponseEntity.ok(Map.of("active", user.isActive(), "message", "User status updated"));
    }

    @GetMapping("/stats")
    public ResponseEntity<Map<String, Object>> getStats() {
        Map<String, Object> stats = new LinkedHashMap<>();

        // User stats
        stats.put("totalUsers", userRepository.count());
        stats.put("activeUsers", userRepository.countByActive(true));

        // Task stats
        stats.put("totalTasks", taskRepository.count());
        stats.put("todoTasks", taskRepository.countByStatus(TaskStatus.TODO));
        stats.put("inProgressTasks", taskRepository.countByStatus(TaskStatus.IN_PROGRESS));
        stats.put("doneTasks", taskRepository.countByStatus(TaskStatus.DONE));
        stats.put("blockedTasks", taskRepository.countByStatus(TaskStatus.BLOCKED));
        stats.put("criticalTasks", taskRepository.countByPriority(Priority.CRITICAL));
        stats.put("highPriorityTasks", taskRepository.countByPriority(Priority.HIGH));

        return ResponseEntity.ok(stats);
    }
}
