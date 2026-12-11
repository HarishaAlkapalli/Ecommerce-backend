package com.example.ecommerce.service;

import java.util.List;

import org.modelmapper.ModelMapper;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import com.example.ecommerce.DTO.ProductDTO;
import com.example.ecommerce.entity.Category;
import com.example.ecommerce.entity.Product;
import com.example.ecommerce.repository.CategoryRepository;
import com.example.ecommerce.repository.ProductRepository;

@Service
public class ProductService {
	private final ProductRepository productRepository;
    private final CategoryRepository categoryRepository;
    private final ModelMapper modelMapper;
	public ProductService(ProductRepository productRepository, CategoryRepository categoryRepository,
			ModelMapper modelMapper) {
		super();
		this.productRepository = productRepository;
		this.categoryRepository = categoryRepository;
		this.modelMapper = modelMapper;
	}
	// Convert Entity into DTO
    private ProductDTO convertToDTO(Product product) {

        ProductDTO dto =
                modelMapper.map(product, ProductDTO.class);

        dto.setCategoryId(product.getCategory().getId());

        dto.setCategoryName(
                product.getCategory().getCategoryName());

        return dto;
    }

    // Add Product
    public ProductDTO addProduct(ProductDTO dto) {

        Category category = categoryRepository
                .findById(dto.getCategoryId())
                .orElseThrow(() ->
                    new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Category not found"));

        Product product =
                modelMapper.map(dto, Product.class);

        product.setCategory(category);

        Product saved = productRepository.save(product);

        return convertToDTO(saved);
    }

    // Get All Products
    public List<ProductDTO> getAllProducts() {

        return productRepository.findAll()
                .stream()
                .map(product -> convertToDTO(product))
                .toList();
    }

    // Get Product By ID
    public ProductDTO getProductById(Long id) {

        Product product = productRepository.findById(id)
                .orElseThrow(() ->
                    new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Product not found"));

        return convertToDTO(product);
    }

    // Update Product
    public ProductDTO updateProduct(Long id, ProductDTO dto) {

        Product product = productRepository.findById(id)
                .orElseThrow(() ->
                    new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Product not found"));

        Category category = categoryRepository
                .findById(dto.getCategoryId())
                .orElseThrow(() ->
                    new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Category not found"));

        product.setProductName(dto.getProductName());
        product.setPrice(dto.getPrice());
        product.setQuantity(dto.getQuantity());
        product.setCategory(category);
        product.setImageUrl(dto.getImageUrl());
        product.setBrand(dto.getBrand());

        Product updated = productRepository.save(product);

        return convertToDTO(updated);
    }

    // Delete Product
    public void deleteProduct(Long id) {

        Product product = productRepository.findById(id)
                .orElseThrow(() ->
                    new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Product not found"));

        productRepository.delete(product);
    }
//*******
    // Get Products By Category ID
    public List<ProductDTO> getProductsByCategory(Long id) {

        if (!categoryRepository.existsById(id)) {
            throw new ResponseStatusException(
                HttpStatus.NOT_FOUND, "Category not found");
        }

        return productRepository.findByCategoryId(id)
                .stream()
                .map(product -> convertToDTO(product))
                .toList();
    }
    //************
 // Get One Product By Category ID and Product ID
    public ProductDTO getProductByCategoryAndProduct(
            Long categoryId, Long productId) {

        // Check whether category exists
        if (!categoryRepository.existsById(categoryId)) {
            throw new ResponseStatusException(
                    HttpStatus.NOT_FOUND, "Category not found");
        }

        // Find product belonging to that category
        Product product = productRepository
                .findByIdAndCategory_Id(productId, categoryId)
                .orElseThrow(() ->
                    new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Product not found in this category"));

        return convertToDTO(product);
    } 
    
    
}
