package com.example.customerservce.controller;

import com.example.customerservce.model.Customer;
import com.example.customerservce.service.CustomerService;
import com.example.customerservce.service.CustomerWithOrders;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import reactor.core.publisher.Mono;

import java.util.List;
@CrossOrigin(origins = "http://localhost:3000")
@RestController
@RequestMapping("/api/customers")
public class CustomerController {

    @Autowired
    private CustomerService customerService;

    @GetMapping
    public List<Customer> getAll() {
        return customerService.getAllCustomers();
    }

    @PostMapping
    public Customer create(@RequestBody Customer customer) {
        return customerService.saveCustomer(customer);
    }

    @GetMapping("/{id}/with-orders")
    public Mono<CustomerWithOrders> getCustomerWithOrders(@PathVariable Long id) {
        return customerService.getCustomerWithOrders(id);
    }
}