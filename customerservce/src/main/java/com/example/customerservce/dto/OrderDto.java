package com.example.customerservce.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor

public class OrderDto {
    private Long id;
    private String product;
    private Integer quantity;
    private Long customerId;

    public OrderDto(long l, String product) {
        this.id=l;
        this.product=product;
    }
}
