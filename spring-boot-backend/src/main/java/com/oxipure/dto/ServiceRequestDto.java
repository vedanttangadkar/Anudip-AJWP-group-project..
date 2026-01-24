package com.oxipure.dto;

import com.oxipure.entity.ServiceRequest;
import com.oxipure.entity.ServiceStatus;
import com.oxipure.entity.ServiceType;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ServiceRequestDto {

    private Long id;
    private String ticketNumber;
    private Long userId;
    private String userName;
    private Long userProductId;
    private String productName;
    private String productModel;
    private ServiceType serviceType;
    private String issueDescription;
    private String contactPhone;
    private String serviceAddress;
    private String serviceCity;
    private String servicePincode;
    private LocalDate preferredDate;
    private String preferredTimeSlot;
    private ServiceStatus status;
    private Long technicianId;
    private String technicianName;
    private LocalDateTime scheduledAt;
    private LocalDateTime completedAt;
    private String technicianNotes;
    private String resolutionNotes;
    private BigDecimal serviceCost;
    private BigDecimal partsCost;
    private BigDecimal totalCost;
    private Integer rating;
    private String feedback;
    private LocalDateTime createdAt;

    public static ServiceRequestDto fromEntity(ServiceRequest sr) {
        return ServiceRequestDto.builder()
                .id(sr.getId())
                .ticketNumber(sr.getTicketNumber())
                .userId(sr.getUser().getId())
                .userName(sr.getUser().getFullName())
                .userProductId(sr.getUserProduct() != null ? sr.getUserProduct().getId() : null)
                .productName(sr.getUserProduct() != null ? sr.getUserProduct().getProduct().getName() : null)
                .productModel(sr.getUserProduct() != null ? sr.getUserProduct().getProduct().getModel() : null)
                .serviceType(sr.getServiceType())
                .issueDescription(sr.getIssueDescription())
                .contactPhone(sr.getContactPhone())
                .serviceAddress(sr.getServiceAddress())
                .serviceCity(sr.getServiceCity())
                .servicePincode(sr.getServicePincode())
                .preferredDate(sr.getPreferredDate())
                .preferredTimeSlot(sr.getPreferredTimeSlot())
                .status(sr.getStatus())
                .technicianId(sr.getTechnician() != null ? sr.getTechnician().getId() : null)
                .technicianName(sr.getTechnician() != null ? sr.getTechnician().getFullName() : null)
                .scheduledAt(sr.getScheduledAt())
                .completedAt(sr.getCompletedAt())
                .technicianNotes(sr.getTechnicianNotes())
                .resolutionNotes(sr.getResolutionNotes())
                .serviceCost(sr.getServiceCost())
                .partsCost(sr.getPartsCost())
                .totalCost(sr.getTotalCost())
                .rating(sr.getRating())
                .feedback(sr.getFeedback())
                .createdAt(sr.getCreatedAt())
                .build();
    }
}
