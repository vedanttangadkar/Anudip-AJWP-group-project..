package com.oxipure.repository;

import com.oxipure.entity.ProductStatus;
import com.oxipure.entity.User;
import com.oxipure.entity.UserProduct;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@Repository
public interface UserProductRepository extends JpaRepository<UserProduct, Long> {

    Optional<UserProduct> findBySerialNumber(String serialNumber);

    Page<UserProduct> findByUser(User user, Pageable pageable);

    List<UserProduct> findByUserAndStatus(User user, ProductStatus status);

    @Query("SELECT up FROM UserProduct up WHERE up.user.id = :userId ORDER BY up.registeredAt DESC")
    List<UserProduct> findByUserId(@Param("userId") Long userId);

    @Query("SELECT up FROM UserProduct up WHERE up.nextServiceDueDate <= :date AND up.status = 'ACTIVE'")
    List<UserProduct> findProductsDueForService(@Param("date") LocalDate date);

    @Query("SELECT up FROM UserProduct up WHERE up.warrantyEndDate <= :date AND up.status = 'ACTIVE'")
    List<UserProduct> findProductsWithExpiringWarranty(@Param("date") LocalDate date);

    @Query("SELECT COUNT(up) FROM UserProduct up WHERE up.user.id = :userId")
    long countByUserId(@Param("userId") Long userId);

    boolean existsBySerialNumber(String serialNumber);
}
