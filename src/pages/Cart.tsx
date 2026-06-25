import { useState } from "react";
import Navbar from "../components/Navbar";
import { Link } from "react-router-dom";


type CartItem = {
    id: number;
    name: string;
    price: number;
    quantity: number;
};

const initialCart: CartItem[] = [
    { id: 1, name: "Paracetamol", price: 500, quantity: 2 },
    { id: 2, name: "Vitamin C", price: 1200, quantity: 1 },
];

export default function Cart() {
    const [cart, setCart] = useState<CartItem[]>(initialCart);

    const removeItem = (id: number) => {
        setCart(cart.filter((item) => item.id !== id));
    };

    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    return (
        <>
            <Navbar />

            <div className="cart-page">
                <h2>Your Cart</h2>

                {cart.length === 0 ? (
                    <p className="empty">Your cart is empty 🛒</p>
                ) : (
                    <>
                        <div className="cart-list">
                            {cart.map((item) => (
                                <div className="cart-item" key={item.id}>
                                    <div>
                                        <h3>{item.name}</h3>
                                        <p>Price: ₦{item.price.toLocaleString()}</p>
                                        <p>Qty: {item.quantity}</p>
                                    </div>

                                    <button
                                        className="remove-btn"
                                        onClick={() => removeItem(item.id)}
                                    >
                                        Remove
                                    </button>
                                </div>
                            ))}
                        </div>

                        <div className="cart-summary">
                            <h3>Total: ₦{total.toLocaleString()}</h3>
                            <button className="checkout-btn"><Link style={{ color: "white", textDecoration: "none" }} to="/checkout">Proceed to Checkout</Link></button>
                        </div>
                    </>
                )}
            </div>
        </>
    );
}