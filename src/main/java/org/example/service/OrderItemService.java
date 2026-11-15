package org.example.service;

import org.example.model.OrderItem;
import org.example.repository.OrderItemRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class OrderItemService {
    private final OrderItemRepository orderItemRepository;

    public OrderItemService(OrderItemRepository orderItemRepository) {
        this.orderItemRepository = orderItemRepository;
    }

    public List<OrderItem> getAllOrderItems() {
        return orderItemRepository.findAll();
    }

    public Optional<OrderItem> getOrderItemById(Long id) {
        return orderItemRepository.findById(id);
    }

    public List<OrderItem> getOrderItemsByOrder(Long orderId) {
        return orderItemRepository.findAll().stream()
                .filter(item -> item.getOrder() != null && item.getOrder().getId().equals(orderId))
                .toList();
    }

    public OrderItem createOrderItem(OrderItem orderItem) {
        return orderItemRepository.save(orderItem);
    }

    public Optional<OrderItem> updateOrderItem(Long id, OrderItem updatedOrderItem) {
        return orderItemRepository.findById(id)
                .map(existingOrderItem -> {
                    existingOrderItem.setOrder(updatedOrderItem.getOrder());
                    existingOrderItem.setProduct(updatedOrderItem.getProduct());
                    existingOrderItem.setQuantity(updatedOrderItem.getQuantity());
                    existingOrderItem.setUnitPrice(updatedOrderItem.getUnitPrice());
                    return orderItemRepository.save(existingOrderItem);
                });
    }

    public boolean deleteOrderItem(Long id) {
        if (!orderItemRepository.existsById(id)) {
            return false;
        }
        orderItemRepository.deleteById(id);
        return true;
    }
}
