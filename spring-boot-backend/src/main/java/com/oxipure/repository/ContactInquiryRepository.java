package com.oxipure.repository;

import com.oxipure.entity.ContactInquiry;
import com.oxipure.entity.InquirySubject;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

@Repository
public interface ContactInquiryRepository extends JpaRepository<ContactInquiry, Long> {

    Page<ContactInquiry> findByReadFalse(Pageable pageable);

    Page<ContactInquiry> findByRespondedFalse(Pageable pageable);

    Page<ContactInquiry> findBySubject(InquirySubject subject, Pageable pageable);

    Page<ContactInquiry> findAllByOrderByCreatedAtDesc(Pageable pageable);

    @Query("SELECT COUNT(c) FROM ContactInquiry c WHERE c.read = false")
    long countUnread();

    @Query("SELECT COUNT(c) FROM ContactInquiry c WHERE c.responded = false")
    long countUnanswered();
}
