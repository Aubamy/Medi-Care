import { useState } from "react";

type Product = {
    id: number;
    name: string;
    price: number;
    stock: number;
};

type Props = {
    setEditProduct: (product: Product) => void;
};

export default function Products({ setEditProduct }: Props) {
    const [products] = useState<Product[]>([
        { id: 1, name: "Paracetamol", price: 500, stock: 100 },
        { id: 2, name: "Vitamin C", price: 1200, stock: 80 },
    ]);

    return (
        <div>
            <h2>Products</h2>

            {products.map((p) => (
                <div className="product-row" key={p.id}>
                    <div>
                        <strong>{p.name}</strong>
                        <p>₦{p.price}</p>
                        <p>Stock: {p.stock}</p>
                    </div>

                    <button onClick={() => setEditProduct(p)}>Edit</button>
                </div>
            ))}
        </div>
    );
}