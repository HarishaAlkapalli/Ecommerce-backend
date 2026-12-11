package com.example.ecommerce.entity;

import java.util.List;

import jakarta.persistence.*;

@Entity
@Table(name = "categories")
public class Category {

 @Id
 @GeneratedValue(strategy = GenerationType.IDENTITY)
private Long id;
private String categoryName;
private String description;
@Column(name = "image_url", length = 1000)
private String imageUrl;


@OneToMany(mappedBy = "category")
private List<Product> products;
public Category() {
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
public List<Product> getProducts() {
	return products;
}
public void setProducts(List<Product> products) {
	this.products = products;
}


}
