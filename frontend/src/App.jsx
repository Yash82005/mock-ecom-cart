import { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [page, setPage] = useState("products");
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/products")
      .then(res => setProducts(res.data));
  }, []);

  const fetchCart = () => {
    axios.get("http://localhost:5000/api/cart")
      .then(res => setCart(res.data.cart));
  };

  const addToCart = (id) => {
    axios.post("http://localhost:5000/api/cart", {
      productId: id,
      qty: 1
    }).then(() => {
      alert("Item added ✅");
    });
  };

 const removeFromCart = async (id) => {
  try {
    const res = await axios.delete(`http://localhost:5000/api/cart/${id}`);
    console.log("Removed:", res.data);
    fetchCart(); 
  } catch (error) {
    console.error("❌ Remove failed:", error);
    alert("Remove failed!");
  }
};

  const handleCheckout = async () => {
  const res = await fetch("http://localhost:5000/api/checkout", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, email }),
  });

  const data = await res.json();
  if (res.ok) {
    alert("Checkout successful!");
    console.log("Receipt:", data.receipt);
  } else {
    alert(data.message);
  }
};


  const total = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);

  return (
    <div style={{ padding: 20 }}>
      <h2>🛍️ Mock E-Com Cart</h2>

      {/* Navigation */}
      <div style={{ marginBottom: 20 }}>
        <button onClick={() => setPage("products")}>Products</button>
        <button onClick={() => { setPage("cart"); fetchCart(); }}>
          Cart ({cart.length})
        </button>
      </div>

      {/* Pages */}
      {page === "products" && (
        <div style={{ display: "flex", gap: "15px", flexWrap: "wrap" }}>
          {products.map((p) => (
            <div key={p.id} style={{ border: "1px solid #ddd", padding: "10px", width: "180px" }}>
              <h4>{p.name}</h4>
              <p>₹{p.price}</p>
              <button onClick={() => addToCart(p.id)}>Add to Cart</button>
            </div>
          ))}
        </div>
      )}

      {page === "cart" && (
  <>
    {cart.length === 0 ? (
      <p>No items yet 🛒</p>
    ) : (
      <>
        {cart.map(item => (
          <div key={item.id} style={{ borderBottom: "1px solid #ccc", padding: "10px" }}>
            <strong>{item.name}</strong>
            <p>Qty: {item.qty} × ₹{item.price}</p>
            <button onClick={() => removeFromCart(item._id)}>Remove</button>
          </div>
        ))}

        <h3>Total: ₹{total}</h3>

        {/* Checkout Form */}
        <h3>Checkout 🧾</h3>
        <input id="name" type="text" placeholder="Name" style={{ marginBottom: 10, display: "block" }} />
        <input id="email" type="email" placeholder="Email" style={{ marginBottom: 10, display: "block" }} />

       <button
         onClick={() => {
        const name = document.getElementById("name").value;
        const email = document.getElementById("email").value;

        axios.post("http://localhost:5000/api/checkout", { name, email })
        .then(res => {
        const receipt = res.data.receipt;
        alert(
          `✅ Order Placed!
        Name: ${receipt.name}
        Email: ${receipt.email}
        Total: ₹${receipt.total}
        Time: ${receipt.timestamp}`
        );
        setCart([]);
        setPage("products");
      })
      .catch(err => alert(err.response?.data?.message || "Checkout Failed"));
     }}
       >
      Confirm Checkout ✅
      </button>

      </>
    )}
  </>
)}

    </div>
  );
}

export default App;
