type Props = {
  setView: (view: "products" | "profile") => void;
  setShowAdd: (val: boolean) => void;
};

export default function Sidebar({ setView, setShowAdd }: Props) {
  return (
    <div className="sidebar">
      <h2>Medi Admin</h2>

      <button onClick={() => setView("products")}>Products</button>

      <button onClick={() => setShowAdd(true)}>Add Product</button>

      <button onClick={() => setView("profile")}>Profile</button>

      <button className="logout">Logout</button>
    </div>
  );
}