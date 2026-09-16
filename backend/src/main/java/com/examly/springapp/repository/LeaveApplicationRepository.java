package com.examly.springapp.repository;

import com.examly.springapp.enums.LeaveStatus;
import com.examly.springapp.model.LeaveApplication;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface LeaveApplicationRepository extends JpaRepository<LeaveApplication, Long> {
    List<LeaveApplication> findByTeacherId(Long teacherId);
    List<LeaveApplication> findByStatus(LeaveStatus status);
}
