package com.nexus.taskmanager.repository;

import com.nexus.taskmanager.entity.*;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface TaskRepository extends JpaRepository<Task, Long> {

    List<Task> findByAssignedToId(Long userId);

    List<Task> findByCreatedById(Long userId);

    List<Task> findByStatus(TaskStatus status);

    List<Task> findByPriority(Priority priority);

    List<Task> findByAssignedToIdAndStatus(Long userId, TaskStatus status);

    @Query("SELECT t FROM Task t WHERE t.assignedTo.id = :userId OR t.createdBy.id = :userId")
    List<Task> findAllRelatedToUser(Long userId);

    long countByStatus(TaskStatus status);

    long countByPriority(Priority priority);

    @Query("SELECT COUNT(t) FROM Task t WHERE t.assignedTo.id = :userId AND t.status = :status")
    long countByUserAndStatus(Long userId, TaskStatus status);
}
