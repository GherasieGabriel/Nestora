package org.example.service;

import org.example.model.Category;
import org.example.model.Product;
import org.example.repository.CategoryRepository;
import org.example.repository.ProductRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.ApplicationArguments;
import org.springframework.boot.ApplicationRunner;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.function.Function;
import java.util.stream.Collectors;

@Component
public class CatalogBootstrap implements ApplicationRunner {
    private static final Logger log = LoggerFactory.getLogger(CatalogBootstrap.class);
    private final ProductRepository products;
    private final CategoryRepository categories;

    public CatalogBootstrap(ProductRepository products, CategoryRepository categories) {
        this.products = products;
        this.categories = categories;
    }

    @Override
    @Transactional
    public void run(ApplicationArguments args) {
        Map<String, Category> categoryByName = categories.findAll().stream()
                .collect(Collectors.toMap(c -> normalize(c.getName()), Function.identity(), (first, ignored) -> first));
        for (String name : List.of("Electronics", "Accessories", "Home Office")) {
            categoryByName.computeIfAbsent(normalize(name), key -> {
                Category category = new Category();
                category.setName(name);
                return categories.save(category);
            });
        }

        var existingNames = products.findAll().stream()
                .map(product -> normalize(product.getName()))
                .collect(Collectors.toSet());
        var catalog = List.of(
                new SeedProduct("Studio Headphones", "Comfortable over-ear headphones with balanced sound.", "189.00", 18, "Electronics"),
                new SeedProduct("Portable Bluetooth Speaker", "Compact speaker with room-filling sound.", "79.00", 32, "Electronics"),
                new SeedProduct("4K Webcam", "A crisp camera for calls, streaming, and recording.", "119.00", 14, "Electronics"),
                new SeedProduct("USB-C Hub", "Seven useful ports in a travel-ready aluminum hub.", "48.00", 40, "Accessories"),
                new SeedProduct("Wireless Charging Pad", "A simple fast-charging pad for your desk or nightstand.", "34.00", 45, "Accessories"),
                new SeedProduct("Laptop Stand", "Adjustable aluminum stand for a more comfortable setup.", "64.00", 25, "Home Office"),
                new SeedProduct("Desk Lamp", "Dimmable warm and cool light with a minimal profile.", "52.00", 21, "Home Office"),
                new SeedProduct("Woven Desk Mat", "A soft, durable surface to bring your workspace together.", "29.00", 36, "Home Office"),
                new SeedProduct("Ceramic Coffee Tumbler", "Reusable insulated tumbler with a secure lid.", "24.00", 50, "Home Office"),
                new SeedProduct("Noise-Canceling Earbuds", "Pocket-sized earbuds with clear calls and active noise control.", "149.00", 16, "Electronics"),
                new SeedProduct("1080p Monitor", "A bright, color-accurate display for everyday work.", "219.00", 11, "Electronics"),
                new SeedProduct("Ergonomic Office Chair", "Supportive adjustable seating for long work sessions.", "389.00", 8, "Home Office"),
                new SeedProduct("Cable Organizer Set", "Reusable clips and ties to keep cables neat.", "16.00", 60, "Accessories"),
                new SeedProduct("Smart Power Strip", "Surge-protected outlets with convenient USB charging.", "42.00", 27, "Accessories"),
                new SeedProduct("Portable SSD 1TB", "Fast, pocket-sized storage for files and backups.", "129.00", 19, "Electronics"),
                new SeedProduct("Hardcover Daily Planner", "Undated weekly and daily pages with a clean layout.", "22.00", 44, "Home Office"),
                new SeedProduct("Mechanical Pencil Set", "Three precision pencils with a sturdy desk case.", "18.00", 38, "Home Office"),
                new SeedProduct("Foldable Laptop Sleeve", "Padded recycled-fabric sleeve with accessory pocket.", "39.00", 24, "Accessories"),
                new SeedProduct("Smart LED Bulb Pair", "Warm-to-cool dimmable bulbs controlled from your phone.", "31.00", 33, "Home Office"),
                new SeedProduct("Compact Document Scanner", "Quick two-sided scanning for a tidy paperless office.", "169.00", 7, "Electronics"),
                new SeedProduct("Reusable Water Bottle", "Leak-resistant stainless steel bottle for everyday carry.", "28.00", 41, "Home Office"),
                new SeedProduct("Desktop Microphone", "USB microphone for clear meetings, lessons, and podcasts.", "99.00", 13, "Electronics")
        );

        var additions = catalog.stream()
                .filter(item -> !existingNames.contains(normalize(item.name())))
                .map(item -> {
                    Product product = new Product();
                    product.setName(item.name());
                    product.setDescription(item.description());
                    product.setPrice(new BigDecimal(item.price()));
                    product.setStock(item.stock());
                    product.setCategory(categoryByName.get(normalize(item.category())));
                    product.setSupplier("Nestora marketplace");
                    product.setDeliveryMethod("Standard delivery");
                    return product;
                }).toList();
        if (!additions.isEmpty()) {
            products.saveAll(additions);
            log.info("Added {} sample products to the catalog.", additions.size());
        }
    }

    private static String normalize(String value) {
        return value.trim().toLowerCase(Locale.ROOT);
    }

    private record SeedProduct(String name, String description, String price, int stock, String category) {}
}
