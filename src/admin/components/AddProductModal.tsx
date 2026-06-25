import { useState } from "react";

export default function AddProductModal({ onClose }: any) {
  const [form, setForm] = useState({
    name: "",
    price: "",
    stock: "",
  });

  const handleAdd = () => {
    console.log("Add product:", form);
    onClose();
  };

  return (
    <div className="modal-overlay">
      <div className="modal">
        <h3>Add Product</h3>

        <input
          placeholder="Name"
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />

        <input
          placeholder="Price"
          onChange={(e) => setForm({ ...form, price: e.target.value })}
        />

        <input
          placeholder="Stock"
          onChange={(e) => setForm({ ...form, stock: e.target.value })}
        />

        <button onClick={handleAdd}>Save</button>
        <button onClick={onClose}>Close</button>
      </div>
    </div>
  );
}