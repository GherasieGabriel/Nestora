package org.example.service;

import org.example.model.Admin;
import org.example.repository.AdminRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class AdminService {
    private final AdminRepository adminRepository;

    public AdminService(AdminRepository adminRepository) {
        this.adminRepository = adminRepository;
    }

    public List<Admin> getAllAdmins() {
        return adminRepository.findAll();
    }

    public Optional<Admin> getAdminById(Long id) {
        return adminRepository.findById(id);
    }

    public Admin createAdmin(Admin admin) {
        return adminRepository.save(admin);
    }

    public Optional<Admin> updateAdmin(Long id, Admin updatedAdmin) {
        return adminRepository.findById(id)
                .map(existingAdmin -> {
                    existingAdmin.setName(updatedAdmin.getName());
                    existingAdmin.setEmail(updatedAdmin.getEmail());
                    existingAdmin.setAddress(updatedAdmin.getAddress());
                    existingAdmin.setPermissionLevel(updatedAdmin.getPermissionLevel());
                    existingAdmin.setPostionName(updatedAdmin.getPostionName());
                    return adminRepository.save(existingAdmin);
                });
    }

    public boolean deleteAdmin(Long id) {
        if (!adminRepository.existsById(id)) {
            return false;
        }
        adminRepository.deleteById(id);
        return true;
    }
}
