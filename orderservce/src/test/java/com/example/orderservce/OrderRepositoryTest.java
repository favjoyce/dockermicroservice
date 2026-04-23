package com.example.orderservce;

import com.example.orderservce.model.Order;
import com.example.orderservce.repo.OrderRepository;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.data.jpa.test.autoconfigure.DataJpaTest;

import java.util.List;

import static org.assertj.core.api.Assertions.assertThat;

@DataJpaTest
class OrderRepositoryTest {

    @Autowired
    private OrderRepository orderRepository;   // real repository, no @Mock

    @Test
    void findByCustomerId_ShouldReturnOrdersForGivenCustomer() {
        // 1. Save test data to the in-memory database
        Order order1 = new Order(null, "Laptop", 2, 100L);
        Order order2 = new Order(null, "Mouse", 1, 100L);
        Order order3 = new Order(null, "Keyboard", 1, 200L);
        orderRepository.saveAll(List.of(order1, order2, order3));

        // 2. Call the method we want to test
        List<Order> result = orderRepository.findByCustomerId(100L);

        // 3. Verify the result
        assertThat(result).hasSize(2)
                .extracting(Order::getProduct)
                .containsExactlyInAnyOrder("Laptop", "Mouse");
    }
}