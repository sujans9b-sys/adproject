package com.examly.springapp.model;

import jakarta.persistence.*;

import java.time.LocalDateTime;

@Entity
@Table(name = "fee_concessions")
public class FeeConcession {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "student_id", nullable = false)
    private User student;

    @Column(name = "concession_type", nullable = false)
    private String concessionType; // TRANSPORT, SCHOLARSHIP, TRUANCY_FINE

    @Column(name = "original_fee")
    private Double originalFee;

    @Column(name = "discount_or_fine_amount")
    private Double discountOrFineAmount;

    @Column(name = "is_withdrawn")
    private Boolean isWithdrawn = false;

    private String reason;

    @Column(name = "created_at")
    private LocalDateTime createdAt;

    public FeeConcession() {}

    public FeeConcession(Long id, User student, String concessionType, Double originalFee, Double discountOrFineAmount, Boolean isWithdrawn, String reason, LocalDateTime createdAt) {
        this.id = id;
        this.student = student;
        this.concessionType = concessionType;
        this.originalFee = originalFee;
        this.discountOrFineAmount = discountOrFineAmount;
        this.isWithdrawn = isWithdrawn != null ? isWithdrawn : false;
        this.reason = reason;
        this.createdAt = createdAt != null ? createdAt : LocalDateTime.now();
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public User getStudent() { return student; }
    public void setStudent(User student) { this.student = student; }

    public String getConcessionType() { return concessionType; }
    public void setConcessionType(String concessionType) { this.concessionType = concessionType; }

    public Double getOriginalFee() { return originalFee; }
    public void setOriginalFee(Double originalFee) { this.originalFee = originalFee; }

    public Double getDiscountOrFineAmount() { return discountOrFineAmount; }
    public void setDiscountOrFineAmount(Double discountOrFineAmount) { this.discountOrFineAmount = discountOrFineAmount; }

    public Boolean getIsWithdrawn() { return isWithdrawn; }
    public void setIsWithdrawn(Boolean isWithdrawn) { this.isWithdrawn = isWithdrawn; }

    public String getReason() { return reason; }
    public void setReason(String reason) { this.reason = reason; }

    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }

    public static FeeConcessionBuilder builder() { return new FeeConcessionBuilder(); }

    public static class FeeConcessionBuilder {
        private Long id;
        private User student;
        private String concessionType;
        private Double originalFee;
        private Double discountOrFineAmount;
        private Boolean isWithdrawn = false;
        private String reason;
        private LocalDateTime createdAt;

        public FeeConcessionBuilder id(Long id) { this.id = id; return this; }
        public FeeConcessionBuilder student(User student) { this.student = student; return this; }
        public FeeConcessionBuilder concessionType(String type) { this.concessionType = type; return this; }
        public FeeConcessionBuilder originalFee(Double fee) { this.originalFee = fee; return this; }
        public FeeConcessionBuilder discountOrFineAmount(Double amount) { this.discountOrFineAmount = amount; return this; }
        public FeeConcessionBuilder isWithdrawn(Boolean isWithdrawn) { this.isWithdrawn = isWithdrawn; return this; }
        public FeeConcessionBuilder reason(String reason) { this.reason = reason; return this; }
        public FeeConcessionBuilder createdAt(LocalDateTime time) { this.createdAt = time; return this; }

        public FeeConcession build() {
            return new FeeConcession(id, student, concessionType, originalFee, discountOrFineAmount, isWithdrawn, reason, createdAt);
        }
    }
}
