package org.example.service;

import org.example.model.Admin;
import org.example.repository.AdminRepository;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.ApplicationArguments;
import org.springframework.boot.ApplicationRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

@Component
public class AdminBootstrap implements ApplicationRunner {
    private static final Logger log = LoggerFactory.getLogger(AdminBootstrap.class);
    private final AdminRepository admins;
    private final PasswordEncoder encoder;
    @Value("${nestora.admin.email:}") private String email;
    @Value("${nestora.admin.password:}") private String password;
    public AdminBootstrap(AdminRepository admins, PasswordEncoder encoder) { this.admins = admins; this.encoder = encoder; }

    @Override public void run(ApplicationArguments args) {
        if (email.isBlank() || password.isBlank()) {
            log.info("Admin bootstrap skipped: set NESTORA_ADMIN_EMAIL and NESTORA_ADMIN_PASSWORD to initialize an administrator.");
            return;
        }
        var existing = admins.findByEmailIgnoreCase(email.trim());
        if (existing.isPresent()) {
            Admin admin = existing.get();
            if (admin.getPasswordHash() == null || admin.getPasswordHash().isBlank()) {
                admin.setPasswordHash(encoder.encode(password));
                admins.save(admin);
                log.info("Initialized password for existing administrator {}.", admin.getEmail());
            } else {
                log.info("Administrator {} is already initialized; bootstrap did not change its password.", admin.getEmail());
            }
            return;
        }
        if (admins.count() != 0) {
            log.warn("Admin bootstrap skipped: administrators already exist, but none matches NESTORA_ADMIN_EMAIL.");
            return;
        }
        Admin admin = new Admin();
        admin.setName("Nestora Administrator");
        admin.setEmail(email.trim());
        admin.setAddress("Nestora");
        admin.setPermissionLevel(5);
        admin.setPostionName("Administrator");
        admin.setPasswordHash(encoder.encode(password));
        admins.save(admin);
        log.info("Created initial administrator {}.", admin.getEmail());
    }
}
