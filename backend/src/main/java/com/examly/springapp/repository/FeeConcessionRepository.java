package com.examly.springapp.repository;

import com.examly.springapp.model.FeeConcession;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface FeeConcessionRepository extends JpaRepository<FeeConcession, Long> {
    List<FeeConcession> findByStudentId(Long studentId);
}
