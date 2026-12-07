package org.example.dto;

import org.example.model.enums.DeliveryStatus;
import org.example.model.enums.PaymentStatus;

import java.math.BigDecimal;
import java.util.List;

public record CheckoutReceipt(
        Long orderId,
        PaymentStatus paymentStatus,
        DeliveryStatus deliveryStatus,
        BigDecimal total,
        List<ReceiptItem> items
) {
    public record ReceiptItem(
            Long productId,
            String productName,
            Integer quantity,
            BigDecimal unitPrice,
            BigDecimal lineTotal
    ) {}
}
