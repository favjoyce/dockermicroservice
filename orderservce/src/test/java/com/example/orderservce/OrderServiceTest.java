package com.example.orderservce;



import com.example.orderservce.model.Order;
import com.example.orderservce.repo.OrderRepository;
import com.example.orderservce.service.OrderService;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.Arrays;
import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyLong;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class OrderServiceTest {

    @Mock
    private OrderRepository orderRepository;

    @InjectMocks
    private OrderService orderService;

    private Order sampleOrder1;
    private Order sampleOrder2;
    private List<Order> sampleOrderList;

    @BeforeEach
    void setUp() {
        sampleOrder1 = new Order(1L, "100", 100, 2L);
        sampleOrder2 = new Order(2L, "100", 200, 1L);
        sampleOrderList = Arrays.asList(sampleOrder1, sampleOrder2);
    }

    @Test
    void getAll_ShouldReturnAllOrders() {
        when(orderRepository.findAll()).thenReturn(sampleOrderList);

        List<Order> result = orderService.getAll();

        assertNotNull(result);
        assertEquals(2, result.size());
        assertEquals(sampleOrder1, result.get(0));
        assertEquals(sampleOrder2, result.get(1));

        verify(orderRepository, times(1)).findAll();
    }

    @Test
    void save_ShouldReturnSavedOrder() {
        when(orderRepository.save(any(Order.class))).thenReturn(sampleOrder1);

        Order result = orderService.save(sampleOrder1);

        assertNotNull(result);
        assertEquals(sampleOrder1.getId(), result.getId());
        assertEquals(sampleOrder1.getCustomerId(), result.getCustomerId());

        verify(orderRepository, times(1)).save(sampleOrder1);
    }

    @Test
    void findByCustomerId_ShouldReturnOrdersForGivenCustomer() {
        Long customerId = 100L;
        List<Order> expected = Arrays.asList(sampleOrder1);
        when(orderRepository.findByCustomerId(customerId)).thenReturn(expected);

        List<Order> result = orderService.findByCustomerId(customerId);

        assertNotNull(result);
        assertEquals(1, result.size());
        assertEquals(sampleOrder1, result.get(0));

        verify(orderRepository, times(1)).findByCustomerId(customerId);
    }

    @Test
    void getById_WhenOrderExists_ShouldReturnOrder() {
        Long id = 1L;
        when(orderRepository.findById(id)).thenReturn(Optional.of(sampleOrder1));

        Order result = orderService.getById(id);

        assertNotNull(result);
        assertEquals(sampleOrder1, result);

        verify(orderRepository, times(1)).findById(id);
    }

    @Test
    void getById_WhenOrderDoesNotExist_ShouldReturnNull() {
        Long id = 99L;
        when(orderRepository.findById(id)).thenReturn(Optional.empty());

        Order result = orderService.getById(id);

        assertNull(result);

        verify(orderRepository, times(1)).findById(id);
    }
}
