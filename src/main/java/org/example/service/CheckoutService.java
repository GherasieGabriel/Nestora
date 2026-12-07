package org.example.service;

import org.example.dto.CheckoutItemRequest;
import org.example.dto.CheckoutReceipt;
import org.example.model.Order;
import org.example.model.OrderItem;
import org.example.model.Product;
import org.example.model.User;
import org.example.repository.OrderItemRepository;
import org.example.repository.OrderRepository;
import org.example.repository.ProductRepository;
import org.example.repository.UserRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.HashSet;
import java.util.List;
import java.util.Set;

@Service
public class CheckoutService {
    private final OrderRepository orders;
    private final OrderItemRepository orderItems;
    private final ProductRepository products;
    private final UserRepository users;

    public CheckoutService(OrderRepository orders, OrderItemRepository orderItems,
                           ProductRepository products, UserRepository users) {
        this.orders = orders;
        this.orderItems = orderItems;
        this.products = products;
        this.users = users;
    }

    @Transactional
    public CheckoutReceipt checkout(String customerEmail, List<CheckoutItemRequest> requestedItems) {
        List<CheckoutItemRequest> items = validateItems(requestedItems);
        User customer = users.findByEmailIgnoreCase(customerEmail)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.UNAUTHORIZED));
        List<LockedItem> lockedItems = lockAndCheckStock(items);
        return createOrder(customer, lockedItems);
    }

    private List<CheckoutItemRequest> validateItems(List<CheckoutItemRequest> items) {
        if (items == null || items.isEmpty()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Add at least one product to the order.");
        }

        Set<Long> productIds = new HashSet<>();
        for (CheckoutItemRequest item : items) {
            if (item == null || item.productId() == null || item.quantity() == null || item.quantity() < 1) {
                throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Each product needs a valid ID and positive quantity.");
            }
            if (!productIds.add(item.productId())) {
                throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "A product can appear only once in the order.");
            }
        }

        return items.stream().sorted(Comparator.comparing(CheckoutItemRequest::productId)).toList();
    }

    private List<LockedItem> lockAndCheckStock(List<CheckoutItemRequest> items) {
        List<LockedItem> lockedItems = new ArrayList<>();
        for (CheckoutItemRequest item : items) {
            Product product = products.findByIdForUpdate(item.productId())
                    .orElseThrow(() -> new ResponseStatusException(HttpStatus.BAD_REQUEST, "A selected product no longer exists."));
            if (product.getStock() == null || product.getStock() < item.quantity()) {
                throw new ResponseStatusException(HttpStatus.CONFLICT, "There is not enough stock for " + product.getName() + ".");
            }
            lockedItems.add(new LockedItem(product, item.quantity()));
        }
        return lockedItems;
    }

    private CheckoutReceipt createOrder(User customer, List<LockedItem> lockedItems) {
        Order order = new Order();
        order.setUser(customer);
        Order savedOrder = orders.save(order);

        List<CheckoutReceipt.ReceiptItem> receiptItems = new ArrayList<>();
        BigDecimal total = BigDecimal.ZERO;
        for (LockedItem lockedItem : lockedItems) {
            Product product = lockedItem.product();
            product.setStock(product.getStock() - lockedItem.quantity());

            OrderItem orderItem = new OrderItem();
            orderItem.setOrder(savedOrder);
            orderItem.setProduct(product);
            orderItem.setQuantity(lockedItem.quantity());
            orderItem.setUnitPrice(product.getPrice());
            orderItems.save(orderItem);

            BigDecimal lineTotal = product.getPrice().multiply(BigDecimal.valueOf(lockedItem.quantity()));
            total = total.add(lineTotal);
            receiptItems.add(new CheckoutReceipt.ReceiptItem(
                    product.getId(), product.getName(), lockedItem.quantity(), product.getPrice(), lineTotal));
        }

        return new CheckoutReceipt(savedOrder.getId(), savedOrder.getPaymentStatus(),
                savedOrder.getDeliveryStatus(), total, receiptItems);
    }

    private record LockedItem(Product product, int quantity) {}
}
