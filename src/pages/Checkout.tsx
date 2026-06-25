import { useState } from "react";
import Navbar from "../components/Navbar";


declare global {
    interface Window {
        PaystackPop: any;
    }
}

export default function Checkout() {
    const [form, setForm] = useState({
        email: "",
        phone: "",
        address: "",
    });

    const totalAmount = 2500; // replace later with real cart total

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const payWithPaystack = () => {
        if (!form.email || !form.phone || !form.address) {
            alert("Please fill all required fields");
            return;
        }

        const handler = window.PaystackPop.setup({
            key: "YOUR_PUBLIC_KEY_HERE", // replace with your Paystack public key
            email: form.email,
            amount: totalAmount * 100, // Paystack uses kobo
            currency: "NGN",
            ref: "" + Math.floor(Math.random() * 1000000000 + 1),

            callback: function (response: any) {
                alert("Payment successful! Ref: " + response.reference);
                console.log("Payment success:", response);
            },

            onClose: function () {
                alert("Payment window closed");
            },
        });

        handler.openIframe();
    };

    return (
        <>
            <Navbar />

            <div className="checkout-page">
                <div className="checkout-card">
                    <h2>Checkout</h2>
                    <p>Complete your order securely</p>

                    <input
                        type="email"
                        name="email"
                        placeholder="Email"
                        value={form.email}
                        onChange={handleChange}
                        required
                    />

                    <input
                        type="text"
                        name="phone"
                        placeholder="Phone Number"
                        value={form.phone}
                        onChange={handleChange}
                        required
                    />

                    <textarea
                        name="address"
                        placeholder="Delivery Address"
                        value={form.address}
                        onChange={handleChange}
                        required
                    />

                    <div className="total">
                        Total: ₦{totalAmount.toLocaleString()}
                    </div>

                    <button className="pay-btn" onClick={payWithPaystack}>
                        Pay with Paystack
                    </button>
                </div>
            </div>
        </>
    );
}