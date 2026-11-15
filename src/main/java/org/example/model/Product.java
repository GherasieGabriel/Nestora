package org.example.model;
import jakarta.persistence.*;

import java.math.BigDecimal;

@Entity
@Table(name = "products")
public class Product {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @Column(nullable=false)
    private String name;
    private String description;
    @Column(length = 2000)
    private String specifications;
    private String supplier;
    private String deliveryMethod;
    @Column(length = 2048)
    private String imageUrl;
    @Column(nullable = false)
    private BigDecimal price;

    public void setId(Long id) {
        this.id = id;
    }

    public void setName(String name) {
        this.name = name;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public void setSpecifications(String specifications) { this.specifications = specifications; }

    public void setSupplier(String supplier) { this.supplier = supplier; }

    public void setDeliveryMethod(String deliveryMethod) { this.deliveryMethod = deliveryMethod; }
    public void setImageUrl(String imageUrl) { this.imageUrl = imageUrl; }

    public void setPrice(BigDecimal price) {
        this.price = price;
    }

    public void setStock(Integer stock) {
        this.stock = stock;
    }

    public void setCategory(Category category) {
        this.category = category;
    }

    @Column(nullable = false)
    private Integer stock;

    @ManyToOne
    @JoinColumn(name="category_id",nullable = false)
    private Category category;
    public Long getId() {
        return id;
    }

    public String getName() {
        return name;
    }

    public String getDescription() {
        return description;
    }

    public String getSpecifications() { return specifications; }

    public String getSupplier() { return supplier; }

    public String getDeliveryMethod() { return deliveryMethod; }
    public String getImageUrl() { return imageUrl; }

    public BigDecimal getPrice() {
        return price;
    }

    public Integer getStock() {
        return stock;
    }

    public Category getCategory() {
        return category;
    }
}
