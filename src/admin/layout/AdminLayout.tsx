import { useState } from "react";
import Sidebar from "./Sidebar";
import Products from "../pages/Products";
import Profile from '../pages/Profile';
import AddProductModal from "../components/AddProductModal";
import EditProductModal from "../components/EditProductModal";


type View = "products" | "profile";

export default function AdminLayout() {
    const [view, setView] = useState<View>("products");

    const [showAdd, setShowAdd] = useState(false);
    const [editProduct, setEditProduct] = useState<any>(null);

    return (
        <div className="admin-layout">
            <Sidebar setView={setView} setShowAdd={setShowAdd} />

            <div className="admin-content">
                {view === "products" && (
                    <Products setEditProduct={setEditProduct} />
                )}

                {view === "profile" && <Profile />}

                {showAdd && <AddProductModal onClose={() => setShowAdd(false)} />}

                {editProduct && (
                    <EditProductModal
                        product={editProduct}
                        onClose={() => setEditProduct(null)}
                    />
                )}
            </div>
        </div>
    );
}