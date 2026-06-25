import { useState } from "react";


type Product = {
    id: number;
    name: string;
    price: number;
    stock: number;
    sold: number;
};

export default function AdminDashboard() {
    const [products, setProducts] = useState<Product[]>([
        { id: 1, name: "Paracetamol", price: 500, stock: 100, sold: 20 },
        { id: 2, name: "Vitamin C", price: 1200, stock: 80, sold: 10 },
    ]);

    const [form, setForm] = useState({
        name: "",
        price: "",
        stock: "",
    });

    // ➕ ADD PRODUCT
    const addProduct = () => {
        if (!form.name || !form.price || !form.stock) return;

        const newProduct: Product = {
            id: Date.now(),
            name: form.name,
            price: Number(form.price),
            stock: Number(form.stock),
            sold: 0,
        };

        setProducts([...products, newProduct]);

        setForm({ name: "", price: "", stock: "" });
    };

    // ❌ DELETE PRODUCT
    const deleteProduct = (id: number) => {
        setProducts(products.filter((p) => p.id !== id));
    };

    const totalStock = products.reduce((a, b) => a + b.stock, 0);
    const totalSold = products.reduce((a, b) => a + b.sold, 0);

    return (
        <div className="admin">
            <h1>Admin Dashboard</h1>

            {/* STATS */}
            <div className="stats">
                <div className="card">Products: {products.length}</div>
                <div className="card">Stock: {totalStock}</div>
                <div className="card">Sold: {totalSold}</div>
                <div className="card">Users: 120</div>
            </div>

            {/* ADD PRODUCT */}
            <div className="form">
                <h2>Add Product</h2>

                <input
                    placeholder="Name"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                />

                <input
                    placeholder="Price"
                    type="number"
                    value={form.price}
                    onChange={(e) => setForm({ ...form, price: e.target.value })}
                />

                <input
                    placeholder="Stock"
                    type="number"
                    value={form.stock}
                    onChange={(e) => setForm({ ...form, stock: e.target.value })}
                />

                <button onClick={addProduct}>Add Product</button>
            </div>

            {/* PRODUCT TABLE */}
            <div className="table">
                <h2>Products</h2>

                {products.map((p) => (
                    <div key={p.id} className="row">
                        <div>
                            <strong>{p.name}</strong>
                            <p>₦{p.price}</p>
                        </div>

                        <div>
                            Stock: {p.stock} | Sold: {p.sold}
                        </div>

                        <button onClick={() => deleteProduct(p.id)}>Delete</button>
                    </div>
                ))}
            </div>
        </div>
    );
}