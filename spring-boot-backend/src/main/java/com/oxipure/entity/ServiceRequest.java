package com.oxipure.entity;

import jakarta.persistence.*;
import lombok.*;
import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.annotation.LastModifiedDate;
import org.springframework.data.jpa.domain.support.AuditingEntityListener;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
@Table(name = "service_requests")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@EntityListeners(AuditingEntityListener.class)
public class ServiceRequest {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(unique = true, nullable = false)
    private String ticketNumber;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_product_id")
    private UserProduct userProduct;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private ServiceType serviceType;

    @Column(columnDefinition = "TEXT")
    private String issueDescription;

    private String contactPhone;
    private String serviceAddress;
    private String serviceCity;
    private String servicePincode;

    private LocalDate preferredDate;
    private String preferredTimeSlot;

    @Enumerated(EnumType.STRING)
    @Builder.Default
    private ServiceStatus status = ServiceStatus.PENDING;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "technician_id")
    private User technician;

    private LocalDateTime assignedAt;
    private LocalDateTime scheduledAt;
    private LocalDateTime completedAt;

    @Column(columnDefinition = "TEXT")
    private String technicianNotes;

    @Column(columnDefinition = "TEXT")
    private String resolutionNotes;

    private BigDecimal serviceCost;
    private BigDecimal partsCost;
    private BigDecimal totalCost;

    @Builder.Default
    private Integer rating = 0;

    @Column(columnDefinition = "TEXT")
    private String feedback;

    @CreatedDate
    @Column(updatable = false)
    private LocalDateTime createdAt;

    @LastModifiedDate
    private LocalDateTime updatedAt;
}
