package com.oxipure.repository;

import com.oxipure.entity.ServiceRequest;
import com.oxipure.entity.ServiceStatus;
import com.oxipure.entity.ServiceType;
import com.oxipure.entity.User;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface ServiceRequestRepository extends JpaRepository<ServiceRequest, Long> {

    Optional<ServiceRequest> findByTicketNumber(String ticketNumber);

    Page<ServiceRequest> findByUser(User user, Pageable pageable);

    Page<ServiceRequest> findByUserOrderByCreatedAtDesc(User user, Pageable pageable);

    Page<ServiceRequest> findByStatus(ServiceStatus status, Pageable pageable);

    Page<ServiceRequest> findByServiceType(ServiceType serviceType, Pageable pageable);

    Page<ServiceRequest> findByTechnician(User technician, Pageable pageable);

    List<ServiceRequest> findByTechnicianAndStatusIn(User technician, List<ServiceStatus> statuses);

    @Query("SELECT sr FROM ServiceRequest sr WHERE sr.user.id = :userId ORDER BY sr.createdAt DESC")
    List<ServiceRequest> findRecentByUser(@Param("userId") Long userId, Pageable pageable);

    @Query("SELECT COUNT(sr) FROM ServiceRequest sr WHERE sr.status = :status")
    long countByStatus(@Param("status") ServiceStatus status);

    @Query("SELECT COUNT(sr) FROM ServiceRequest sr WHERE sr.technician.id = :technicianId AND sr.status = :status")
    long countByTechnicianAndStatus(@Param("technicianId") Long technicianId, @Param("status") ServiceStatus status);

    @Query("SELECT sr FROM ServiceRequest sr WHERE " +
            "sr.ticketNumber LIKE CONCAT('%', :search, '%') OR " +
            "LOWER(sr.user.firstName) LIKE LOWER(CONCAT('%', :search, '%')) OR " +
            "LOWER(sr.user.lastName) LIKE LOWER(CONCAT('%', :search, '%'))")
    Page<ServiceRequest> searchServiceRequests(@Param("search") String search, Pageable pageable);
}
