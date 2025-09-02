package com.examly.springapp.service;

import com.examly.springapp.model.*;
import com.examly.springapp.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;

import java.util.Optional;

@Service
public class OrderService {
    private final OrderRepository orderRepository;
    private final ProductRepository productRepository;
    private final OrderItemRepository orderItemRepository;

    @Autowired
    public OrderService(OrderRepository orderRepository, ProductRepository productRepository, OrderItemRepository orderItemRepository) {
        this.orderRepository = orderRepository;
        this.productRepository = productRepository;
        this.orderItemRepository = orderItemRepository;
    }

    @Transactional
    public Order createOrder(Order order) {
        double total = 0.0;
        // Validate orderItems and stock
        for (OrderItem item : order.getOrderItems()) {
            Product product = productRepository.findById(item.getProduct().getId())
                .orElseThrow(() -> new RuntimeException("Product not found: " + item.getProduct().getId()));
            if (item.getQuantity() <= 0) {
                throw new RuntimeException("Quantity must be positive for product: " + product.getName());
            }
            if (item.getQuantity() > product.getStockQuantity()) {
                throw new RuntimeException("Ordered quantity exceeds available stock for product: " + product.getName());
            }
            item.setSubtotal(product.getPrice() * item.getQuantity());
            total += item.getSubtotal();
        }
        order.setOrderDate(LocalDateTime.now());
        order.setTotalAmount(total);
        order.setStatus("PENDING");
        // Save order, then items
        Order savedOrder = orderRepository.save(order);
        for (OrderItem item : order.getOrderItems()) {
            Product product = productRepository.findById(item.getProduct().getId()).get();
            product.setStockQuantity(product.getStockQuantity() - item.getQuantity());
            productRepository.save(product);
            item.setOrder(savedOrder);
            orderItemRepository.save(item);
        }
        savedOrder.setOrderItems(order.getOrderItems());
        return savedOrder;
    }

    public Optional<Order> getOrderById(Long id) {
        return orderRepository.findById(id);
    }
}
