package com.example.orderservce.controller;

import com.example.orderservce.model.Order;
import com.example.orderservce.service.OrderService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;
@CrossOrigin(origins = "http://localhost:3000")
@RestController
@RequestMapping("/api/orders")
public class OrderController {
    @Autowired
    private OrderService service;
    @GetMapping
    public List<Order> getOrders(@RequestParam(required = false) Long customerId) {
        if (customerId != null) {
            return service.findByCustomerId(customerId);
        }
        return service.getAll();
    }

    @PostMapping
    public Order create(@RequestBody Order order) { return service.save(order); }
}
