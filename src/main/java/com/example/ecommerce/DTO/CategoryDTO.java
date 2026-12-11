package com.example.ecommerce.DTO;

import jakarta.validation.constraints.*;
public class CategoryDTO {
private Long id;
@NotBlank(message = "Category name is required")
private String categoryName;
private String description;
@Pattern(
        regexp = "^(https?://.+)?$",
        message = "Invalid image URL"
    )
private String imageUrl;

public CategoryDTO() {
	super();
	// TODO Auto-generated constructor stub
}
public Long getId() {
	return id;
}
public void setId(Long id) {
	this.id = id;
}
public String getCategoryName() {
	return categoryName;
}
public void setCategoryName(String categoryName) {
	this.categoryName = categoryName;
}
public String getDescription() {
	return description;
}
public void setDescription(String description) {
	this.description = description;
}
public String getImageUrl() {
	return imageUrl;
}
public void setImageUrl(String imageUrl) {
	this.imageUrl = imageUrl;
}

}
