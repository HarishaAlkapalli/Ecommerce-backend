
import React, { useEffect, useState } from "react";
import { getCategories, getProducts } from "../services/api";
import ProductCard from "../components/ProductCard";
import { Link } from "react-router-dom";

function Home() {

    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        Promise.all([getProducts(), getCategories()])
            .then(([productRes, categoryRes]) => {
                setProducts(productRes.data);
                setCategories(categoryRes.data);
            })
            .catch(error => {
                console.error("Backend connection error:", error);
            })
            .finally(() => setLoading(false));
    }, []);

    return (
        <div className="container">

            <section className="hero">
                <div>
                    <h1>Discover Your Shopping World</h1>
                    <p>Find the products you love at great prices.</p>
                    <Link to="/products" className="shop-btn">
                        Shop Now
                    </Link>
                </div>
                <div className="hero-icon">🛒</div>
            </section>

            <h2>Shop By Category</h2>

            <div className="category-list">
                {categories.map(category => (
                    <Link
                        key={category.id}
                        to={`/products?category=${category.id}`}
                        className="category-card">
                        {category.categoryName}
                    </Link>
                ))}
            </div>

            <div className="section-heading">
                <h2>Latest Products</h2>
                <Link to="/products">View All</Link>
            </div>

            {loading ? (
                <p>Loading products...</p>
            ) : products.length === 0 ? (
                <p>No products available.</p>
            ) : (
                <div className="product-grid">
                    {products.slice(0, 8).map(product => (
                        <ProductCard
                            key={product.id}
                            product={product}
                        />
                    ))}
                </div>
            )}

        </div>
    );
}

export default Home;
