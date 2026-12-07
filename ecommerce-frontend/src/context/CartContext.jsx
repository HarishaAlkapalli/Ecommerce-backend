
import React, { createContext, useContext, useEffect, useState } from "react";

const CartContext = createContext();

export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {

    const [cart, setCart] = useState(() => {
        return JSON.parse(localStorage.getItem("cart")) || [];
    });

    useEffect(() => {
        localStorage.setItem("cart", JSON.stringify(cart));
    }, [cart]);

    const addToCart = (product) => {
        setCart(prev => {
            const existing = prev.find(item => item.id === product.id);

            if (existing) {
                if (existing.cartQuantity >= existing.quantity) {
                    alert("Available stock limit reached");
                    return prev;
                }

                return prev.map(item =>
                    item.id === product.id
                        ? { ...item, cartQuantity: item.cartQuantity + 1 }
                        : item
                );
            }

            return [...prev, { ...product, cartQuantity: 1 }];
        });
    };

    const removeFromCart = (id) => {
        setCart(prev => prev.filter(item => item.id !== id));
    };

    const updateQuantity = (id, quantity) => {
        setCart(prev => prev.map(item =>
            item.id === id
                ? {
                    ...item,
                    cartQuantity: Math.max(
                        1,
                        Math.min(Number(quantity), item.quantity)
                    )
                }
                : item
        ));
    };

    const clearCart = () => setCart([]);

    const total = cart.reduce(
        (sum, item) => sum + item.price * item.cartQuantity,
        0
    );

    return (
        <CartContext.Provider value={{
            cart,
            addToCart,
            removeFromCart,
            updateQuantity,
            clearCart,
            total
        }}>
            {children}
        </CartContext.Provider>
    );
};
