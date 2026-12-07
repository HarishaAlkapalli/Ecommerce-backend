
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getProductById } from "../services/api";
import { useCart } from "../context/CartContext";

function ProductDetails() {

    const { id } = useParams();
    const [product, setProduct] = useState(null);
    const { addToCart } = useCart();

    useEffect(() => {
        getProductById(id)
            .then(res => setProduct(res.data))
            .catch(err => console.error(err));
    }, [id]);

    if (!product) {
        return <div className="container">Loading product...</div>;
    }

    return (
        <div className="container">

            <div className="details-container">

                <div className="details-image">
                    🛍️
                </div>

                <div className="details-content">

                    <h1>{product.productName}</h1>

                    <h2 className="price">
                        ₹{Number(product.price).toLocaleString("en-IN")}
                    </h2>

                    <p>Category: {product.categoryName}</p>

                    <p>Available Quantity: {product.quantity}</p>

                    <button
                        className="primary-btn"
                        disabled={product.quantity <= 0}
                        onClick={() => addToCart(product)}
                    >
                        Add to Cart
                    </button>

                </div>

            </div>

        </div>
    );
}

export default ProductDetails;
