
import React, { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { getProducts, getCategories } from "../services/api";
import ProductCard from "../components/ProductCard";

function Products() {

    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("");

    const [searchParams] = useSearchParams();

    useEffect(() => {
        setCategory(searchParams.get("category") || "");
    }, [searchParams]);

    useEffect(() => {
        getProducts()
            .then(res => setProducts(res.data))
            .catch(err => console.error(err));

        getCategories()
            .then(res => setCategories(res.data))
            .catch(err => console.error(err));
    }, []);

    const filteredProducts = products.filter(product => {
        const matchesSearch = product.productName
            .toLowerCase()
            .includes(search.toLowerCase());

        const matchesCategory = !category ||
            String(product.categoryId) === String(category);

        return matchesSearch && matchesCategory;
    });

    return (
        <div className="container">

            <h1>Our Products</h1>

            <div className="filter-section">

                <input
                    type="text"
                    placeholder="Search products..."
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                />

                <select
                    value={category}
                    onChange={e => setCategory(e.target.value)}
                >
                    <option value="">All Categories</option>

                    {categories.map(cat => (
                        <option key={cat.id} value={cat.id}>
                            {cat.categoryName}
                        </option>
                    ))}
                </select>

            </div>

            <div className="product-grid">

                {filteredProducts.length > 0 ? (
                    filteredProducts.map(product => (
                        <ProductCard
                            key={product.id}
                            product={product}
                        />
                    ))
                ) : (
                    <p>No matching products found.</p>
                )}

            </div>

        </div>
    );
}

export default Products;
