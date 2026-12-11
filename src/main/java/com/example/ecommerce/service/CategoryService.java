package com.example.ecommerce.service;

import java.util.List;

import org.modelmapper.ModelMapper;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import com.example.ecommerce.DTO.CategoryDTO;
import com.example.ecommerce.entity.Category;
import com.example.ecommerce.repository.CategoryRepository;
import com.example.ecommerce.repository.ProductRepository;
@Service
public class CategoryService {

    private final CategoryRepository categoryRepository;
    private final ProductRepository productRepository;
    private final ModelMapper modelMapper;
	public CategoryService(CategoryRepository categoryRepository, ProductRepository productRepository,
			ModelMapper modelMapper) {
		super();
		this.categoryRepository = categoryRepository;
		this.productRepository = productRepository;
		this.modelMapper = modelMapper;
	}
    
	
	public CategoryDTO addCategory(CategoryDTO dto)
	{
		Category category =
                modelMapper.map(dto, Category.class);

        Category saved =
                categoryRepository.save(category);

        return modelMapper.map(saved, CategoryDTO.class);
	}
	// Get All Categories
    public List<CategoryDTO> getAllCategories() {

        return categoryRepository.findAll()
                .stream()
                .map(category ->
                    modelMapper.map(category, CategoryDTO.class))
                .toList();
    }

    // Get Category By ID
    public CategoryDTO getCategoryById(Long id) {

        Category category = categoryRepository.findById(id)
                .orElseThrow(() ->
                    new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Category not found"));

        return modelMapper.map(category, CategoryDTO.class);
    }

    // Update Category
    public CategoryDTO updateCategory(Long id, CategoryDTO dto) {

        Category category = categoryRepository.findById(id)
                .orElseThrow(() ->
                    new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Category not found"));

        category.setCategoryName(dto.getCategoryName());
        category.setDescription(dto.getDescription());
        category.setImageUrl(dto.getImageUrl());

        Category updated = categoryRepository.save(category);

        return modelMapper.map(updated, CategoryDTO.class);
    }

    // Delete Category
    public void deleteCategory(Long id) {

        Category category = categoryRepository.findById(id)
                .orElseThrow(() ->
                    new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Category not found"));

        if (!productRepository.findByCategoryId(id).isEmpty()) {
            throw new ResponseStatusException(
                HttpStatus.CONFLICT,
                "Cannot delete category because products exist");
        }

        categoryRepository.delete(category);
    }
}

