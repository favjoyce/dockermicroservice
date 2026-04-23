package  com.example.customerservce.service;

import com.example.customerservce.dto.OrderDto;
import com.example.customerservce.model.Customer;
import com.example.customerservce.repo.CustomerRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.reactive.function.client.WebClient;
import reactor.core.publisher.Mono;

import java.util.List;

@Service
public class CustomerService {

    @Autowired
    private CustomerRepository customerRepository;

    @Autowired
    private WebClient webClient;

    // Fetch customer + their orders using WebClient
    public Mono<CustomerWithOrders> getCustomerWithOrders(Long customerId) {
        // First, find the customer
        Customer customer = customerRepository.findById(customerId)
                .orElseThrow(() -> new RuntimeException("Customer not found with id: " + customerId));

        // Then call order microservice to get orders for this customer
        return webClient.get()
                .uri("/api/orders?customerId={customerId}", customerId)
                .retrieve()
                .bodyToFlux(OrderDto.class)   // expects a JSON array
                .collectList()
                .map(orders -> new CustomerWithOrders(customer, orders));
    }
    public List<Customer> getAllCustomers() {
        return customerRepository.findAll();
    }

    public Customer saveCustomer(Customer customer) {
        return customerRepository.save(customer);
    }
}