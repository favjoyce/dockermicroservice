package com.example.customerservce.service;

import com.example.customerservce.dto.OrderDto;
import com.example.customerservce.model.Customer;

import java.util.List;



import com.example.customerservce.dto.OrderDto;
import com.example.customerservce.model.Customer;
import java.util.List;

public class CustomerWithOrders {
    private Customer customer;
    private List<OrderDto> orders;

    public CustomerWithOrders(Customer customer, List<OrderDto> orders) {
        this.customer = customer;
        this.orders = orders;
    }

    public CustomerWithOrders(long l, String alice, List<Long> longs) {
    }

    public Customer getCustomer() { return customer; }
    public void setCustomer(Customer customer) { this.customer = customer; }
    public List<OrderDto> getOrders() { return orders; }
    public void setOrders(List<OrderDto> orders) { this.orders = orders; }
}
