package com.nexus.taskmanager.dto;

import com.nexus.taskmanager.entity.*;
import jakarta.validation.constraints.*;
import lombok.*;
import java.time.LocalDate;

@Getter @Setter @NoArgsConstructor @AllArgsConstructor
public class TaskRequest {

    @NotBlank(message = "Title is required")
    @Size(max = 200, message = "Title must be under 200 characters")
    private String title;

    private String description;

    private Priority priority;

    private TaskStatus status;

    private Category category;

    private LocalDate dueDate;

    private Long assignedToId;

    private String tags;

    @Min(0) @Max(100)
    private int completionPercent;
}
