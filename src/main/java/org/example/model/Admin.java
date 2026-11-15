package org.example.model;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Table;
import com.fasterxml.jackson.annotation.JsonIgnore;

@Entity
@Table(name="admins")
public class Admin extends Person{
    @Column(nullable = false)
    private int permissionLevel;

    @Column(nullable = false)
    private String postionName;

    @JsonIgnore
    @Column(name = "password_hash")
    private String passwordHash;

    @JsonIgnore
    public String getPasswordHash() { return passwordHash; }

    @JsonIgnore
    public void setPasswordHash(String passwordHash) { this.passwordHash = passwordHash; }

    public int getPermissionLevel() {
        return permissionLevel;
    }

    public void setPermissionLevel(int permissionLevel) {
        this.permissionLevel = permissionLevel;
    }

    public String getPostionName() {
        return postionName;
    }

    public void setPostionName(String postionName) {
        this.postionName = postionName;
    }
}
