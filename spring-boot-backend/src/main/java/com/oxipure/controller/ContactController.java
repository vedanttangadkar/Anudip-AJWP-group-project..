package com.oxipure.controller;

import com.oxipure.dto.ApiResponse;
import com.oxipure.dto.ContactInquiryDto;
import com.oxipure.entity.ContactInquiry;
import com.oxipure.repository.ContactInquiryRepository;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/contact")
@RequiredArgsConstructor
@Tag(name = "Contact", description = "Contact inquiry endpoints")
public class ContactController {

    private final ContactInquiryRepository contactInquiryRepository;

    @PostMapping
    @Operation(summary = "Submit a contact inquiry")
    public ResponseEntity<ApiResponse<Void>> submitInquiry(@Valid @RequestBody ContactInquiryDto request) {
        ContactInquiry inquiry = ContactInquiry.builder()
                .name(request.getName())
                .email(request.getEmail())
                .phone(request.getPhone())
                .subject(request.getSubject())
                .message(request.getMessage())
                .build();

        contactInquiryRepository.save(inquiry);

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.success("Thank you for your inquiry. We will get back to you shortly."));
    }
}
