import { useState } from "react";

export default function Product() {
  const [variant, setVariant] = useState("500g");
  const [quantity, setQuantity] = useState(1);
  const [cartOpen, setCartOpen] = useState(false);
  const [cart, setCart] = useState([]);

  const prices = { "250g": 10, "500g": 18, "1kg": 32 };
  const total = prices[variant] * quantity;

  const addToCart = () => {
    const newItem = {
      name: "Aurora Roast",
      variant,
      quantity,
      price: prices[variant],
    };
    setCart([...cart, newItem]);
    setCartOpen(true);
  };

  const removeFromCart = (index) => {
    setCart(cart.filter((_, i) => i !== index));
  };

  return (
    <div className="container section">
      <h2>Aurora Roast</h2>
      <p>Premium organic Arabica beans, roasted weekly for maximum freshness.</p>

      {/* Variant selector */}
      <div style={{ margin: "1rem 0" }}>
        <label>Choose size: </label>
        <select
          value={variant}
          onChange={(e) => setVariant(e.target.value)}
          style={{ padding: "0.4rem", borderRadius: "8px" }}
        >
          <option value="250g">250g</option>
          <option value="500g">500g</option>
          <option value="1kg">1kg</option>
        </select>
      </div>

      {/* Quantity */}
      <div style={{ margin: "1rem 0" }}>
        <label>Quantity: </label>
        <input
          type="number"
          min="1"
          value={quantity}
          onChange={(e) => setQuantity(Number(e.target.value))}
          style={{
            width: "70px",
            textAlign: "center",
            padding: "0.4rem",
            borderRadius: "8px",
          }}
        />
      </div>

      {/* Price */}
      <p>
        <strong>${total.toFixed(2)}</strong>
      </p>

      {/* Add to Cart */}
      <button className="btn btn-primary" onClick={addToCart}>
        Add to Cart
      </button>

      {/* Overlay */}
      {cartOpen && (
        <div className="cart-overlay" onClick={() => setCartOpen(false)}></div>
      )}

      {/* Cart Drawer */}
      <div className={`cart-drawer ${cartOpen ? "open" : ""}`}>
        <div className="cart-header">
          <h3>Your Cart</h3>
          <button className="btn btn-outline" onClick={() => setCartOpen(false)}>
            Close
          </button>
        </div>

        {cart.length === 0 ? (
          <p style={{ padding: "1rem" }}>Your cart is empty.</p>
        ) : (
          <ul className="cart-items">
            {cart.map((item, index) => (
              <li key={index} className="cart-item">
                <div>
                  <strong>{item.name}</strong>
                  <p>
                    {item.quantity} × {item.variant} — $
                    {(item.quantity * item.price).toFixed(2)}
                  </p>
                </div>
                <button
                  className="btn btn-delete"
                  onClick={() => removeFromCart(index)}
                >
                  ❌
                </button>
              </li>
            ))}
          </ul>
        )}

        {cart.length > 0 && (
          <div className="cart-footer">
            <p>
              <strong>
                Total: $
                {cart
                  .reduce((acc, item) => acc + item.quantity * item.price, 0)
                  .toFixed(2)}
              </strong>
            </p>
            <button className="btn btn-primary">Checkout</button>
          </div>
        )}
      </div>
    </div>
  );
}
