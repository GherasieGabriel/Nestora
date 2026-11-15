package org.example.controller;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.example.repository.AdminRepository;
import org.example.repository.UserRepository;
import org.example.model.User;
import org.springframework.http.HttpStatus;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.context.SecurityContext;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.web.context.HttpSessionSecurityContextRepository;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.csrf.CsrfToken;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/auth")
public class AuthController {
    private final AdminRepository admins;
    private final UserRepository users;
    private final PasswordEncoder encoder;
    private final HttpSessionSecurityContextRepository contextRepository = new HttpSessionSecurityContextRepository();
    public AuthController(AdminRepository admins, UserRepository users, PasswordEncoder encoder) { this.admins = admins; this.users = users; this.encoder = encoder; }
    public record LoginRequest(String email, String password) {}
    public record RegisterRequest(String name, String email, String address, String password) {}

    @GetMapping("/csrf")
    public Map<String, String> csrf(CsrfToken token) { return Map.of("token", token.getToken()); }

    @PostMapping("/login")
    public Map<String, String> login(@RequestBody LoginRequest body, HttpServletRequest request, HttpServletResponse response) {
        String email = body == null || body.email() == null ? "" : body.email().trim();
        String password = body == null ? null : body.password();
        var admin = admins.findByEmailIgnoreCase(email);
        var user = users.findByEmailIgnoreCase(email);
        boolean adminMatch = admin.isPresent() && admin.get().getPasswordHash() != null && password != null
                && encoder.matches(password, admin.get().getPasswordHash());
        boolean userMatch = user.isPresent() && user.get().getPasswordHash() != null && password != null
                && encoder.matches(password, user.get().getPasswordHash());
        if (!adminMatch && !userMatch) {
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Invalid email or password");
        }
        String role = adminMatch ? "admin" : "client";
        String accountEmail = adminMatch ? admin.get().getEmail() : user.get().getEmail();
        var auth = new UsernamePasswordAuthenticationToken(accountEmail, null,
                List.of(new SimpleGrantedAuthority(adminMatch ? "ROLE_ADMIN" : "ROLE_CUSTOMER")));
        request.getSession(true);
        request.changeSessionId();
        SecurityContext context = SecurityContextHolder.createEmptyContext();
        context.setAuthentication(auth);
        SecurityContextHolder.setContext(context);
        contextRepository.saveContext(context, request, response);
        return Map.of("role", role, "email", accountEmail);
    }

    @PostMapping("/register")
    @ResponseStatus(HttpStatus.CREATED)
    public Map<String, String> register(@RequestBody RegisterRequest body, HttpServletRequest request, HttpServletResponse response) {
        if (body == null || blank(body.name()) || blank(body.email()) || blank(body.address())
                || body.password() == null || body.password().length() < 8) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Complete all fields and use a password of at least 8 characters");
        }
        String email = body.email().trim();
        if (admins.existsByEmailIgnoreCase(email) || users.existsByEmailIgnoreCase(email)) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "An account with that email already exists");
        }
        User user = new User();
        user.setName(body.name().trim());
        user.setEmail(email);
        user.setAddress(body.address().trim());
        user.setPasswordHash(encoder.encode(body.password()));
        users.save(user);

        request.getSession(true);
        request.changeSessionId();
        var auth = new UsernamePasswordAuthenticationToken(email, null, List.of(new SimpleGrantedAuthority("ROLE_CUSTOMER")));
        SecurityContext context = SecurityContextHolder.createEmptyContext();
        context.setAuthentication(auth);
        SecurityContextHolder.setContext(context);
        contextRepository.saveContext(context, request, response);
        return Map.of("role", "client", "email", email);
    }

    private boolean blank(String value) { return value == null || value.isBlank(); }

    @GetMapping("/me")
    public Map<String, String> me() {
        var auth = SecurityContextHolder.getContext().getAuthentication();
        if (auth == null || !auth.isAuthenticated()) throw new ResponseStatusException(HttpStatus.UNAUTHORIZED);
        boolean admin = auth.getAuthorities().stream().anyMatch(a -> a.getAuthority().equals("ROLE_ADMIN"));
        boolean customer = auth.getAuthorities().stream().anyMatch(a -> a.getAuthority().equals("ROLE_CUSTOMER"));
        if (!admin && !customer) throw new ResponseStatusException(HttpStatus.UNAUTHORIZED);
        return Map.of("role", admin ? "admin" : "client", "email", auth.getName());
    }

    @PostMapping("/logout")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void logout(HttpServletRequest request) {
        SecurityContextHolder.clearContext();
        var session = request.getSession(false);
        if (session != null) session.invalidate();
    }
}
