
package com.example.ecommerce.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.ecommerce.entity.Product;

public interface ProductRepository extends JpaRepository<Product, Long> {

    List<Product> findByCategoryId(Long categoryId);

    Optional<Product> findByIdAndCategory_Id(Long productId, Long categoryId);
    List<Product> findByCategoryIdAndBrand(
    	    Long categoryId,
    	    String brand
    	);
}
