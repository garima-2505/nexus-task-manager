package com.nexus.taskmanager.dto;

import com.nexus.taskmanager.entity.*;
import lombok.*;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class TaskResponse {
    private Long id;
    private String title;
    private String description;
    private TaskStatus status;
    private Priority priority;
    private Category category;
    private LocalDate dueDate;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
    private String tags;
    private int completionPercent;

    // Creator info
    private Long createdById;
    private String createdByName;

    // Assignee info
    private Long assignedToId;
    private String assignedToName;
    private String assignedToEmail;
}
