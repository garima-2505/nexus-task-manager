package com.nexus.taskmanager.service;

import com.nexus.taskmanager.dto.*;
import com.nexus.taskmanager.entity.*;
import com.nexus.taskmanager.exception.*;
import com.nexus.taskmanager.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class TaskService {

    private final TaskRepository taskRepository;
    private final UserRepository userRepository;

    @Transactional
    public TaskResponse createTask(TaskRequest request, String currentUserEmail) {
        User creator = getUserByEmail(currentUserEmail);

        Task task = Task.builder()
                .title(request.getTitle())
                .description(request.getDescription())
                .priority(request.getPriority() != null ? request.getPriority() : Priority.MEDIUM)
                .status(request.getStatus() != null ? request.getStatus() : TaskStatus.TODO)
                .category(request.getCategory() != null ? request.getCategory() : Category.GENERAL)
                .dueDate(request.getDueDate())
                .tags(request.getTags())
                .completionPercent(request.getCompletionPercent())
                .createdBy(creator)
                .build();

        if (request.getAssignedToId() != null) {
            User assignee = userRepository.findById(request.getAssignedToId())
                    .orElseThrow(() -> new ResourceNotFoundException("Assignee not found"));
            task.setAssignedTo(assignee);
        }

        return toResponse(taskRepository.save(task));
    }

    public List<TaskResponse> getAllTasksForUser(String email, Role role) {
        User user = getUserByEmail(email);
        List<Task> tasks;

        if (role == Role.ROLE_ADMIN) {
            tasks = taskRepository.findAll();
        } else {
            tasks = taskRepository.findAllRelatedToUser(user.getId());
        }

        return tasks.stream().map(this::toResponse).collect(Collectors.toList());
    }

    public List<TaskResponse> getMyTasks(String email) {
        User user = getUserByEmail(email);
        return taskRepository.findByAssignedToId(user.getId())
                .stream().map(this::toResponse).collect(Collectors.toList());
    }

    public TaskResponse getTaskById(Long id, String email, Role role) {
        Task task = getTask(id);
        User user = getUserByEmail(email);

        if (role != Role.ROLE_ADMIN &&
                !task.getCreatedBy().getId().equals(user.getId()) &&
                (task.getAssignedTo() == null || !task.getAssignedTo().getId().equals(user.getId()))) {
            throw new AccessDeniedException("You do not have access to this task");
        }

        return toResponse(task);
    }

    @Transactional
    public TaskResponse updateTask(Long id, TaskRequest request, String email, Role role) {
        Task task = getTask(id);
        User user = getUserByEmail(email);

        if (role != Role.ROLE_ADMIN && !task.getCreatedBy().getId().equals(user.getId())) {
            throw new AccessDeniedException("Only the task creator or admin can update this task");
        }

        task.setTitle(request.getTitle());
        task.setDescription(request.getDescription());
        if (request.getPriority() != null) task.setPriority(request.getPriority());
        if (request.getStatus() != null) task.setStatus(request.getStatus());
        if (request.getCategory() != null) task.setCategory(request.getCategory());
        task.setDueDate(request.getDueDate());
        task.setTags(request.getTags());
        task.setCompletionPercent(request.getCompletionPercent());

        if (request.getAssignedToId() != null) {
            User assignee = userRepository.findById(request.getAssignedToId())
                    .orElseThrow(() -> new ResourceNotFoundException("Assignee not found"));
            task.setAssignedTo(assignee);
        }

        return toResponse(taskRepository.save(task));
    }

    @Transactional
    public TaskResponse updateStatus(Long id, TaskStatus status, String email, Role role) {
        Task task = getTask(id);
        User user = getUserByEmail(email);

        boolean isAssignee = task.getAssignedTo() != null &&
                task.getAssignedTo().getId().equals(user.getId());
        boolean isCreator = task.getCreatedBy().getId().equals(user.getId());

        if (role != Role.ROLE_ADMIN && !isAssignee && !isCreator) {
            throw new AccessDeniedException("You cannot update the status of this task");
        }

        task.setStatus(status);
        if (status == TaskStatus.DONE) task.setCompletionPercent(100);

        return toResponse(taskRepository.save(task));
    }

    @Transactional
    public void deleteTask(Long id, String email, Role role) {
        Task task = getTask(id);
        User user = getUserByEmail(email);

        if (role != Role.ROLE_ADMIN && !task.getCreatedBy().getId().equals(user.getId())) {
            throw new AccessDeniedException("Only the task creator or admin can delete this task");
        }

        taskRepository.delete(task);
    }

    // ─── Helpers ────────────────────────────────────────
    private Task getTask(Long id) {
        return taskRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Task not found with id: " + id));
    }

    private User getUserByEmail(String email) {
        return userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("User not found: " + email));
    }

    private TaskResponse toResponse(Task task) {
        TaskResponse res = TaskResponse.builder()
                .id(task.getId())
                .title(task.getTitle())
                .description(task.getDescription())
                .status(task.getStatus())
                .priority(task.getPriority())
                .category(task.getCategory())
                .dueDate(task.getDueDate())
                .createdAt(task.getCreatedAt())
                .updatedAt(task.getUpdatedAt())
                .tags(task.getTags())
                .completionPercent(task.getCompletionPercent())
                .createdById(task.getCreatedBy().getId())
                .createdByName(task.getCreatedBy().getFullName())
                .build();

        if (task.getAssignedTo() != null) {
            res.setAssignedToId(task.getAssignedTo().getId());
            res.setAssignedToName(task.getAssignedTo().getFullName());
            res.setAssignedToEmail(task.getAssignedTo().getEmail());
        }

        return res;
    }
}
