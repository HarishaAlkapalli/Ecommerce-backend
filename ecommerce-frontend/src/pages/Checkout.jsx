
import React, { useState } from "react";
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

function Checkout() {

    const { cart, total, clearCart } = useCart();
    const navigate = useNavigate();

    const [customer, setCustomer] = useState({
        name: "",
        email: "",
        phone: "",
        address: ""
    });

    const handleChange = (e) => {
        setCustomer({
            ...customer,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (cart.length === 0) {
            alert("Your cart is empty");
            return;
        }

        alert("Checkout details captured. Order API is not connected yet.");

        console.log({
            customer,
            products: cart,
            total
        });

        // Do not clear cart until an actual order is successfully placed.
    };

    if (cart.length === 0) {
        return (
            <div className="container">
                <h2>Your cart is empty.</h2>
                <button onClick={() => navigate("/products")}>
                    Shop Now
                </button>
            </div>
        );
    }

    return (
        <div className="container">

            <h1>Checkout</h1>

            <div className="checkout-layout">

                <form onSubmit={handleSubmit} className="checkout-form">

                    <h2>Customer Details</h2>

                    <input
                        name="name"
                        placeholder="Full Name"
                        value={customer.name}
                        onChange={handleChange}
                        required
                    />

                    <input
                        type="email"
                        name="email"
                        placeholder="Email Address"
                        value={customer.email}
                        onChange={handleChange}
                        required
                    />

                    <input
                        name="phone"
                        placeholder="Phone Number"
                        value={customer.phone}
                        onChange={handleChange}
                        required
                    />

                    <textarea
                        name="address"
                        placeholder="Delivery Address"
                        value={customer.address}
                        onChange={handleChange}
                        required
                    />

                    <button type="submit" className="primary-btn">
                        Submit Details
                    </button>

                </form>

                <div className="order-summary">

                    <h2>Order Summary</h2>

                    {cart.map(item => (
                        <p key={item.id}>
                            {item.productName} × {item.cartQuantity}
                            <span>
                                ₹{item.price * item.cartQuantity}
                            </span>
                        </p>
                    ))}

                    <hr />

                    <h3>Total: ₹{total.toLocaleString("en-IN")}</h3>

                </div>

            </div>

        </div>
    );
}

export default Checkout;
