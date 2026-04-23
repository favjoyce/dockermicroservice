package com.example.customerservce.integrationTest;

import com.example.customerservce.controller.CustomerController;
import com.example.customerservce.model.Customer;
import com.example.customerservce.service.CustomerService;
import com.example.customerservce.service.CustomerWithOrders;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.webmvc.test.autoconfigure.WebMvcTest;
import org.springframework.http.MediaType;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.MockMvc;
import reactor.core.publisher.Mono;

import java.util.List;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@WebMvcTest(CustomerController.class)
class CustomerControllerIntegrationTest {

    @Autowired
    private MockMvc mockMvc;

    @MockitoBean
    private CustomerService customerService;

    @Test
    void getAll_ShouldReturnListOfCustomers() throws Exception {
        Customer customer1 = new Customer(1L, "Alice");
        Customer customer2 = new Customer(2L, "Bob");
        List<Customer> customers = List.of(customer1, customer2);

        when(customerService.getAllCustomers()).thenReturn(customers);

        mockMvc.perform(get("/api/customers"))
                .andExpect(status().isOk())
                .andExpect(content().contentType(MediaType.APPLICATION_JSON))
                .andExpect(jsonPath("$.length()").value(2))
                .andExpect(jsonPath("$[0].id").value(1))
                .andExpect(jsonPath("$[0].name").value("Alice"))
                .andExpect(jsonPath("$[1].id").value(2))
                .andExpect(jsonPath("$[1].name").value("Bob"));
    }

    @Test
    void create_ShouldReturnSavedCustomer() throws Exception {
        Customer input = new Customer(null, "Charlie");
        Customer saved = new Customer(3L, "Charlie");

        when(customerService.saveCustomer(any(Customer.class))).thenReturn(saved);

        mockMvc.perform(post("/api/customers")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"name\":\"Charlie\"}"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.id").value(3))
                .andExpect(jsonPath("$.name").value("Charlie"));
    }

    @Test
    void getCustomerWithOrders_WhenCustomerExists_ShouldReturnCustomerWithOrders() throws Exception {
        CustomerWithOrders dto = new CustomerWithOrders(1L, "Alice", List.of(101L, 102L));
        when(customerService.getCustomerWithOrders(eq(1L))).thenReturn(Mono.just(dto));

        mockMvc.perform(get("/api/customers/1/with-orders"))
                .andExpect(status().isOk())
                .andExpect(content().contentType(MediaType.APPLICATION_JSON))
                .andExpect(jsonPath("$.id").value(1))
                .andExpect(jsonPath("$.name").value("Alice"))
                .andExpect(jsonPath("$.orderIds.length()").value(2))
                .andExpect(jsonPath("$.orderIds[0]").value(101))
                .andExpect(jsonPath("$.orderIds[1]").value(102));
    }

    @Test
    void getCustomerWithOrders_WhenCustomerNotFound_ShouldReturnNotFound() throws Exception {
        when(customerService.getCustomerWithOrders(eq(99L))).thenReturn(Mono.empty());

        mockMvc.perform(get("/api/customers/99/with-orders"))
                .andExpect(status().isNotFound());
    }
}