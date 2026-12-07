package org.example.service;

import org.example.model.Order;
import org.example.model.enums.DeliveryStatus;
import org.example.model.enums.PaymentStatus;
import org.example.repository.OrderRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class OrderService {
    private final OrderRepository orderRepository;

    public OrderService(OrderRepository orderRepository) {
        this.orderRepository = orderRepository;
    }

    public List<Order> getAllOrders() {
        return orderRepository.findAll();
    }

    public Optional<Order> getOrderById(Long id) {
        return orderRepository.findById(id);
    }

    public List<Order> getOrdersForUser(String email){
        return orderRepository.findByUser_EmailIgnoreCase(email);
    }

    public List<Order> getOrdersByUser(Long userId) {
        return orderRepository.findAll().stream()
                .filter(order -> order.getUser() != null && order.getUser().getId().equals(userId))
                .toList();
    }

    public Order createOrder(Order order) {
        return orderRepository.save(order);
    }

    public Optional<Order> updateOrder(Long id, Order updatedOrder) {
        return orderRepository.findById(id)
                .map(existingOrder -> {
                    existingOrder.setUser(updatedOrder.getUser());
                    existingOrder.setPaymentStatus(updatedOrder.getPaymentStatus());
                    existingOrder.setDeliveryStatus(updatedOrder.getDeliveryStatus());
                    return orderRepository.save(existingOrder);
                });
    }

    public Optional<Order> updateOrderStatus(Long id, PaymentStatus paymentStatus, DeliveryStatus deliveryStatus) {
        return orderRepository.findById(id)
                .map(existingOrder -> {
                    if (paymentStatus != null) {
                        existingOrder.setPaymentStatus(paymentStatus);
                    }
                    if (deliveryStatus != null) {
                        existingOrder.setDeliveryStatus(deliveryStatus);
                    }
                    return orderRepository.save(existingOrder);
                });
    }

    public boolean deleteOrder(Long id) {
        if (!orderRepository.existsById(id)) {
            return false;
        }
        orderRepository.deleteById(id);
        return true;
    }
}
