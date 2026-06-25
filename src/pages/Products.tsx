import Navbar from "../components/Navbar";



type Product = {
    id: number;
    name: string;
    description: string;
    category: string;
    quantity: number;
    price: number;
    image: string;
};

const products: Product[] = [
    {
        id: 1,
        name: "Paracetamol",
        description: "Used for pain relief and fever reduction.",
        category: "Pain Relief",
        quantity: 120,
        price: 500,
        image: "https://res.cloudinary.com/did3rdelg/image/upload/v1782313432/D_pharmacy/zshbmshhfigxnknenp8w.jpg",
    },
    {
        id: 2,
        name: "Amoxicillin",
        description: "Antibiotic used to treat bacterial infections.",
        category: "Antibiotics",
        quantity: 80,
        price: 1500,
        image: "https://res.cloudinary.com/did3rdelg/image/upload/v1782313432/D_pharmacy/zshbmshhfigxnknenp8w.jpg",
    },
    {
        id: 3,
        name: "Vitamin C",
        description: "Boosts immunity and overall health.",
        category: "Supplements",
        quantity: 200,
        price: 1200,
        image: "https://res.cloudinary.com/did3rdelg/image/upload/v1782313432/D_pharmacy/zshbmshhfigxnknenp8w.jpg",
    },

];

export default function Products() {
    const handleAddToCart = (product: Product) => {
        console.log("Added to cart:", product);
        // later: connect to cart state or Redux
    };

    return (
        <>
            <Navbar />

            <div className="products-page">
                <h2 className="title">Available Medicines</h2>

                <div className="products-grid">
                    {products.map((product) => (
                        <div className="product-card" key={product.id}>
                            <img src={product.image} alt={product.name} />

                            <div className="product-info">
                                <h3>{product.name}</h3>

                                <p className="desc">{product.description}</p>

                                <div className="meta">
                                    <span>{product.category}</span>
                                    <span>Qty: {product.quantity}</span>
                                </div>

                                <div className="price">
                                    ₦{product.price.toLocaleString()}
                                </div>

                                <button
                                    className="cart-btn"
                                    onClick={() => handleAddToCart(product)}
                                >
                                    Add to Cart
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </>
    );
}