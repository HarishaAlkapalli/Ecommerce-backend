
import React from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

function Cart() {

    const {
        cart,
        removeFromCart,
        updateQuantity,
        total
    } = useCart();

    if (cart.length === 0) {
        return (
            <div className="container empty-cart">
                <h2>Your Cart is Empty</h2>
                <Link to="/products" className="shop-btn">
                    Continue Shopping
                </Link>
            </div>
        );
    }

    return (
        <div className="container">

            <h1>Shopping Cart</h1>

            <div className="cart-list">

                {cart.map(item => (

                    <div className="cart-item" key={item.id}>

                        <div className="cart-icon">🛍️</div>

                        <div className="cart-info">
                            <h3>{item.productName}</h3>
                            <p>₹{item.price}</p>
                        </div>

                        <input
                            type="number"
                            min="1"
                            max={item.quantity}
                            value={item.cartQuantity}
                            onChange={e =>
                                updateQuantity(item.id, e.target.value)
                            }
                        />

                        <p>
                            ₹{item.price * item.cartQuantity}
                        </p>

                        <button
                            className="remove-btn"
                            onClick={() => removeFromCart(item.id)}
                        >
                            Remove
                        </button>

                    </div>

                ))}

            </div>

            <div className="cart-total">
                <h2>
                    Total: ₹{total.toLocaleString("en-IN")}
                </h2>

                <Link to="/checkout" className="shop-btn">
                    Proceed to Checkout
                </Link>
            </div>

        </div>
    );
}

export default Cart;
