
import React from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

function ProductCard({ product }) {

    const { addToCart } = useCart();

    return (
        <div className="product-card">

            <div className="product-image">
                <span>🛍️</span>
            </div>

            <div className="product-info">

                <h3>{product.productName}</h3>

                <p className="price">
                    ₹{Number(product.price).toLocaleString("en-IN")}
                </p>

                <p className="stock">
                    {product.quantity > 0
                        ? `Stock: ${product.quantity}`
                        : "Out of stock"}
                </p>

                <div className="product-actions">

                    <Link to={`/products/${product.id}`}
                        className="details-btn">
                        Details
                    </Link>

                    <button
                        onClick={() => addToCart(product)}
                        disabled={product.quantity <= 0}>
                        Add to Cart
                    </button>

                </div>
            </div>
        </div>
    );
}

export default ProductCard;
