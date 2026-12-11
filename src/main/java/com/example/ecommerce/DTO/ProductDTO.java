package com.example.ecommerce.DTO;


import jakarta.validation.constraints.*;
public class ProductDTO {
	private Long id;

    @NotBlank(message = "Product name is required")
	private String productName;
    @NotNull(message = "Price is required")
    @Positive(message = "Price must be greater than zero")
	private double price;
    @NotNull(message = "Quantity is required")
	private Integer quantity;

    

    @NotNull(message = "Category ID is required")
    @Positive(message = "Invalid category ID")
	private Long categoryId;
	 @NotBlank(message = "Category name is required")
	private String categoryName;
	
	    
	 @NotBlank(message = "Brand is required")
	private String brand;
	 @Pattern(
		        regexp = "^(https?://.+)?$",
		        message = "Image URL must start with http:// or https://"
		    )
	private String imageUrl;

	public ProductDTO() {
		super();
		// TODO Auto-generated constructor stub
	}

	public Long getId() {
		return id;
	}

	public void setId(Long id) {
		this.id = id;
	}

	public String getProductName() {
		return productName;
	}

	public void setProductName(String productName) {
		this.productName = productName;
	}

	public double getPrice() {
		return price;
	}

	public void setPrice(double price) {
		this.price = price;
	}

	public int getQuantity() {
		return quantity;
	}

	public void setQuantity(int quantity) {
		this.quantity = quantity;
	}

	public Long getCategoryId() {
		return categoryId;
	}

	public void setCategoryId(Long categoryId) {
		this.categoryId = categoryId;
	}

	public String getCategoryName() {
		return categoryName;
	}

	public void setCategoryName(String categoryName) {
		this.categoryName = categoryName;
	}

	public String getBrand() {
		return brand;
	}

	public void setBrand(String brand) {
		this.brand = brand;
	}

	public String getImageUrl() {
		return imageUrl;
	}

	public void setImageUrl(String imageUrl) {
		this.imageUrl = imageUrl;
	}
	
	

}
