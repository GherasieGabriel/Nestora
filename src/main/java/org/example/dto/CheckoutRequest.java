package org.example.dto;

import java.util.List;

public record CheckoutRequest(List<CheckoutItemRequest> items) {}
