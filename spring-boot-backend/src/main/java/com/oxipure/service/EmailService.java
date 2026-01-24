package com.oxipure.service;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
@Slf4j
public class EmailService {

    private final JavaMailSender mailSender;

    @Value("${spring.mail.username:noreply@oxipure.in}")
    private String fromEmail;

    @Value("${app.frontend-url:http://localhost:3000}")
    private String frontendUrl;

    @Async
    public void sendVerificationEmail(String toEmail, String name, String token) {
        try {
            SimpleMailMessage message = new SimpleMailMessage();
            message.setFrom(fromEmail);
            message.setTo(toEmail);
            message.setSubject("Verify Your Oxipure Account");
            message.setText(String.format(
                    "Hello %s,\n\n" +
                    "Thank you for registering with Oxipure Water Purification!\n\n" +
                    "Please click the link below to verify your email address:\n" +
                    "%s/verify-email?token=%s\n\n" +
                    "This link will expire in 24 hours.\n\n" +
                    "If you didn't create an account, please ignore this email.\n\n" +
                    "Best regards,\n" +
                    "Oxipure Team",
                    name, frontendUrl, token
            ));
            mailSender.send(message);
            log.info("Verification email sent to: {}", toEmail);
        } catch (Exception e) {
            log.error("Failed to send verification email to: {}", toEmail, e);
        }
    }

    @Async
    public void sendPasswordResetEmail(String toEmail, String name, String token) {
        try {
            SimpleMailMessage message = new SimpleMailMessage();
            message.setFrom(fromEmail);
            message.setTo(toEmail);
            message.setSubject("Reset Your Oxipure Password");
            message.setText(String.format(
                    "Hello %s,\n\n" +
                    "We received a request to reset your password.\n\n" +
                    "Please click the link below to reset your password:\n" +
                    "%s/reset-password?token=%s\n\n" +
                    "This link will expire in 1 hour.\n\n" +
                    "If you didn't request a password reset, please ignore this email.\n\n" +
                    "Best regards,\n" +
                    "Oxipure Team",
                    name, frontendUrl, token
            ));
            mailSender.send(message);
            log.info("Password reset email sent to: {}", toEmail);
        } catch (Exception e) {
            log.error("Failed to send password reset email to: {}", toEmail, e);
        }
    }

    @Async
    public void sendServiceConfirmationEmail(String toEmail, String name, String ticketNumber) {
        try {
            SimpleMailMessage message = new SimpleMailMessage();
            message.setFrom(fromEmail);
            message.setTo(toEmail);
            message.setSubject("Service Request Confirmed - " + ticketNumber);
            message.setText(String.format(
                    "Hello %s,\n\n" +
                    "Your service request has been confirmed.\n\n" +
                    "Ticket Number: %s\n\n" +
                    "Our team will contact you shortly to schedule the service.\n\n" +
                    "You can track your service request status in your account dashboard.\n\n" +
                    "Best regards,\n" +
                    "Oxipure Service Team",
                    name, ticketNumber
            ));
            mailSender.send(message);
            log.info("Service confirmation email sent to: {}", toEmail);
        } catch (Exception e) {
            log.error("Failed to send service confirmation email to: {}", toEmail, e);
        }
    }

    @Async
    public void sendOrderConfirmationEmail(String toEmail, String name, String orderNumber) {
        try {
            SimpleMailMessage message = new SimpleMailMessage();
            message.setFrom(fromEmail);
            message.setTo(toEmail);
            message.setSubject("Order Confirmed - " + orderNumber);
            message.setText(String.format(
                    "Hello %s,\n\n" +
                    "Thank you for your order!\n\n" +
                    "Order Number: %s\n\n" +
                    "We are processing your order and will notify you once it ships.\n\n" +
                    "You can track your order status in your account dashboard.\n\n" +
                    "Best regards,\n" +
                    "Oxipure Team",
                    name, orderNumber
            ));
            mailSender.send(message);
            log.info("Order confirmation email sent to: {}", toEmail);
        } catch (Exception e) {
            log.error("Failed to send order confirmation email to: {}", toEmail, e);
        }
    }
}
