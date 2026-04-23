package com.example.customerservce.integrationTest;

import com.example.customerservce.dto.OrderDto;
import com.example.customerservce.model.Customer;
import com.example.customerservce.repo.CustomerRepository;
import com.example.customerservce.service.CustomerService;
import com.example.customerservce.service.CustomerWithOrders;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.context.jdbc.Sql;
import org.springframework.web.reactive.function.client.WebClient;
import reactor.core.publisher.Flux;
import reactor.core.publisher.Mono;
import reactor.test.StepVerifier;

import java.util.List;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.anyLong;
import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.when;

@SpringBootTest
@ActiveProfiles("test")  // uses application-test.properties with H2 and spring.jpa.hibernate.ddl-auto=create-drop
class CustomerServiceIntegrationTest {

    @Autowired
    private CustomerService customerService;

    @Autowired
    private CustomerRepository customerRepository;

    @MockitoBean
    private WebClient webClient;

    private WebClient.RequestHeadersUriSpec<?> uriSpec;
    private WebClient.RequestHeadersSpec<?> headersSpec;
    private WebClient.ResponseSpec responseSpec;

    @BeforeEach
    void setUp() {
        // Clear database before each test
        customerRepository.deleteAll();

        // Mock the WebClient fluent API
        uriSpec = mock(WebClient.RequestHeadersUriSpec.class);
        headersSpec = mock(WebClient.RequestHeadersSpec.class);
        responseSpec = mock(WebClient.ResponseSpec.class);

        when(webClient.get()).thenReturn((WebClient.RequestHeadersUriSpec) uriSpec);
//        when(uriSpec.uri(anyString(), anyLong())).thenReturn(headersSpec);
        when(headersSpec.retrieve()).thenReturn(responseSpec);
    }

    // Helper to mock the external orders response
    private void mockOrdersResponse(List<OrderDto> orders) {
        when(responseSpec.bodyToFlux(OrderDto.class)).thenReturn(Flux.fromIterable(orders));
    }

    @Test
    void getAllCustomers_ShouldReturnAllCustomers() {
        // Given
        Customer alice = new Customer(null, "Alice");
        Customer bob = new Customer(null, "Bob");
        customerRepository.saveAll(List.of(alice, bob));

        // When
        List<Customer> result = customerService.getAllCustomers();

        // Then
        assertThat(result).hasSize(2);
        assertThat(result).extracting(Customer::getName).containsExactlyInAnyOrder("Alice", "Bob");
    }

    @Test
    void saveCustomer_ShouldPersistAndReturnCustomer() {
        // Given
        Customer pending = new Customer(null, "Charlie");

        // When
        Customer saved = customerService.saveCustomer(pending);

        // Then
        assertThat(saved.getId()).isNotNull();
        assertThat(saved.getName()).isEqualTo("Charlie");
        assertThat(customerRepository.findById(saved.getId())).isPresent();
    }

    @Test
    void getCustomerWithOrders_WhenCustomerExists_ReturnsCustomerWithOrders() {
        // Given: a customer in the database
        Customer customer = customerRepository.save(new Customer(null, "Alice"));
        List<OrderDto> orders = List.of(
                new OrderDto(101L, "Laptop"),
                new OrderDto(102L, "Mouse")
        );
        mockOrdersResponse(orders);

        // When
        Mono<CustomerWithOrders> result = customerService.getCustomerWithOrders(customer.getId());

        // Then
        StepVerifier.create(result)
                .assertNext(cwo -> {
                    assertThat(cwo.getCustomer().getId()).isEqualTo(customer.getId());
                    assertThat(cwo.getCustomer().getName()).isEqualTo("Alice");
                    assertThat(cwo.getOrders()).hasSize(2);
                    assertThat(cwo.getOrders().get(0).getProduct()).isEqualTo("Laptop");
                    assertThat(cwo.getOrders().get(1).getProduct()).isEqualTo("Mouse");
                })
                .verifyComplete();
    }

    @Test
    void getCustomerWithOrders_WhenCustomerNotFound_ThrowsRuntimeException() {
        // Given: no customer with id 999
        Long nonExistentId = 999L;

        // When / Then
        assertThatThrownBy(() -> customerService.getCustomerWithOrders(nonExistentId))
                .isInstanceOf(RuntimeException.class)
                .hasMessageContaining("Customer not found with id: " + nonExistentId);
    }
}