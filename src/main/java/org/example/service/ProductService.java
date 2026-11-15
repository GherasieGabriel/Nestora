package org.example.service;

import org.example.model.Product;
import org.example.repository.ProductRepository;
import org.example.repository.CategoryRepository;
import org.springframework.stereotype.Service;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;
import java.util.Optional;
import java.util.Locale;

@Service
public class ProductService {
    private final ProductRepository productRepository;
    private final CategoryRepository categoryRepository;

    public ProductService(ProductRepository productRepository, CategoryRepository categoryRepository) {
        this.productRepository = productRepository;
        this.categoryRepository = categoryRepository;
    }

    public List<Product> getAllProducts() {
        return productRepository.findAll();
    }

    public List<Product> searchProducts(String query, Long categoryId, Boolean lowStock) {
        String normalizedQuery = query == null ? "" : query.trim().toLowerCase(Locale.ROOT);
        return productRepository.findAll().stream()
                .filter(product -> normalizedQuery.isEmpty()
                        || product.getName().toLowerCase(Locale.ROOT).contains(normalizedQuery)
                        || (product.getDescription() != null
                            && product.getDescription().toLowerCase(Locale.ROOT).contains(normalizedQuery)))
                .filter(product -> categoryId == null || (product.getCategory() != null
                        && categoryId.equals(product.getCategory().getId())))
                .filter(product -> !Boolean.TRUE.equals(lowStock)
                        || (product.getStock() != null && product.getStock() <= 5))
                .toList();
    }

    public Optional<Product> getProductById(Long id) {
        return productRepository.findById(id);
    }

    public List<Product> getProductsByCategory(Long categoryId) {
        return productRepository.findAll().stream()
                .filter(product -> product.getCategory() != null && product.getCategory().getId().equals(categoryId))
                .toList();
    }

    public Product createProduct(Product product) {
        product.setCategory(resolveCategory(product.getCategory()));
        return productRepository.save(product);
    }

    public Optional<Product> updateProduct(Long id, Product updatedProduct) {
        return productRepository.findById(id)
                .map(existingProduct -> {
                    existingProduct.setName(updatedProduct.getName());
                    existingProduct.setDescription(updatedProduct.getDescription());
                    existingProduct.setSpecifications(updatedProduct.getSpecifications());
                    existingProduct.setSupplier(updatedProduct.getSupplier());
                    existingProduct.setDeliveryMethod(updatedProduct.getDeliveryMethod());
                    existingProduct.setImageUrl(updatedProduct.getImageUrl());
                    existingProduct.setPrice(updatedProduct.getPrice());
                    existingProduct.setStock(updatedProduct.getStock());
                    if (updatedProduct.getCategory() != null) {
                        existingProduct.setCategory(resolveCategory(updatedProduct.getCategory()));
                    }
                    return productRepository.save(existingProduct);
                });
    }

    private org.example.model.Category resolveCategory(org.example.model.Category category) {
        if (category == null || category.getId() == null) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Select a category for the product.");
        }
        return categoryRepository.findById(category.getId())
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.BAD_REQUEST, "The selected category no longer exists."));
    }

    public boolean deleteProduct(Long id) {
        if (!productRepository.existsById(id)) {
            return false;
        }
        productRepository.deleteById(id);
        return true;
    }
}
