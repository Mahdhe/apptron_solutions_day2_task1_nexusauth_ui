import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Nav, { Footer, Toast, CartIcon, TrashIcon, PlusIcon, ArrowRight } from "../components/Nav";
import sharedStyles from "../components/styles";
import { PRODUCTS, ALL_CATEGORIES } from "../hooks/useCart";

function ShopPage({ cart }) {
  const {
    cartItems, addToCart, removeFromCart,
    updateQuantity, clearCart,
    itemCount, subtotal, shipping, total,
  } = cart;

  const navigate = useNavigate();
  const [activeCategory, setActiveCategory] = useState("All");
  const [addedMap, setAddedMap]             = useState({});
  const [toast, setToast]                   = useState({ show: false, message: "" });

  // Filter products by category
  const filteredProducts = activeCategory === "All"
    ? PRODUCTS
    : PRODUCTS.filter(p => p.category === activeCategory);

  // Handle add to cart with animation feedback
  const handleAddToCart = (product) => {
    addToCart(product);
    setAddedMap(prev => ({ ...prev, [product.id]: true }));
    setTimeout(() => setAddedMap(prev => ({ ...prev, [product.id]: false })), 1500);
    setToast({ show: true, message: `"${product.name}" added to cart!` });
    setTimeout(() => setToast({ show: false, message: "" }), 2500);
  };

  const handleCheckout = () => {
    alert(`🎉 Order Placed!\n\nItems: ${cartItems.length} products\nTotal: $${total.toFixed(2)}\n\nThank you for shopping with NexusAuth!`);
    clearCart();
  };

  return (
    <div className="shop-page">
      <style>{sharedStyles}</style>
      <Nav page="shop" cartCount={itemCount} />

      <div className="shop-main">

        {/* Welcome Banner */}
        <div className="welcome-banner">
          <h2>🛍️ Welcome to NexusStore</h2>
          <p>Discover our curated collection of premium products. Free shipping on orders over $100.</p>
        </div>

        {/* Category Filter */}
        <div className="category-filter">
          {ALL_CATEGORIES.map(cat => (
            <button
              key={cat}
              className={`cat-btn ${activeCategory === cat ? "active" : ""}`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="shop-layout">

          {/* ── Product Grid ── */}
          <div>
            <div className="shop-header">
              <div>
                <h1>{activeCategory === "All" ? "All Products" : activeCategory}</h1>
                <p>{filteredProducts.length} items found</p>
              </div>
            </div>

            <div className="product-grid">
              {filteredProducts.map(product => {
                const cartItem = cartItems.find(i => i.id === product.id);
                const isAdded  = addedMap[product.id];
                return (
                  <div key={product.id} className="product-card">
                    <div className="product-img-wrap">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="product-img"
                        onError={e => { e.target.style.display = "none"; e.target.parentElement.style.background = "#eef0ff"; }}
                      />
                      {product.badge && (
                        <span className="product-badge">{product.badge}</span>
                      )}
                    </div>
                    <div className="product-info">
                      <div className="product-category">{product.category}</div>
                      <div className="product-name">{product.name}</div>
                      <div className="product-desc">{product.desc}</div>
                      <div className="product-footer">
                        <div className="product-price">
                          <span className="currency">$</span>
                          {product.price.toFixed(2)}
                        </div>
                        {cartItem ? (
                          <div className="qty-controls">
                            <button className="qty-btn" onClick={() => updateQuantity(product.id, cartItem.quantity - 1)}>−</button>
                            <span className="qty-value">{cartItem.quantity}</span>
                            <button className="qty-btn" onClick={() => updateQuantity(product.id, cartItem.quantity + 1)}>+</button>
                          </div>
                        ) : (
                          <button
                            className={`add-btn ${isAdded ? "added" : ""}`}
                            onClick={() => handleAddToCart(product)}
                          >
                            <PlusIcon />
                            {isAdded ? "Added!" : "Add"}
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* ── Cart Panel ── */}
          <div className="cart-panel">
            <div className="cart-header">
              <span className="cart-title">
                <CartIcon size={20} />
                Cart
                {itemCount > 0 && <span className="cart-count-chip">{itemCount}</span>}
              </span>
              {cartItems.length > 0 && (
                <button className="cart-clear-btn" onClick={clearCart}>Clear all</button>
              )}
            </div>

            {cartItems.length === 0 ? (
              <div className="cart-empty">
                <div className="cart-empty-icon">🛒</div>
                <h3>Your cart is empty</h3>
                <p>Add products to get started</p>
              </div>
            ) : (
              <>
                <div className="cart-items">
                  {cartItems.map(item => (
                    <div key={item.id} className="cart-item">
                      <div className="cart-item-emoji">
                        <img src={item.image} alt={item.name} style={{ width: "100%", height: "100%", objectFit: "cover", borderRadius: "10px" }} />
                      </div>
                      <div className="cart-item-info">
                        <div className="cart-item-name">{item.name}</div>
                        <div className="cart-item-price">
                          ${(item.price * item.quantity).toFixed(2)}
                          {item.quantity > 1 && (
                            <span style={{ color: "#9898b8", fontWeight: 400 }}>
                              {" "}(${item.price.toFixed(2)} × {item.quantity})
                            </span>
                          )}
                        </div>
                      </div>
                      <div className="qty-controls">
                        <button className="qty-btn" onClick={() => updateQuantity(item.id, item.quantity - 1)}>−</button>
                        <span className="qty-value">{item.quantity}</span>
                        <button className="qty-btn" onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
                      </div>
                      <button className="cart-item-remove" onClick={() => removeFromCart(item.id)} title="Remove">
                        <TrashIcon />
                      </button>
                    </div>
                  ))}
                </div>

                <div className="cart-summary">
                  <div className="summary-row">
                    <span>Subtotal ({itemCount} items)</span>
                    <span>${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="summary-row">
                    <span>Shipping</span>
                    <span style={{ color: shipping === 0 ? "#38a169" : "inherit" }}>
                      {shipping === 0 ? "FREE" : `$${shipping.toFixed(2)}`}
                    </span>
                  </div>
                  {shipping > 0 && (
                    <div style={{ fontSize: 11, color: "#9898b8", marginTop: -4, marginBottom: 4 }}>
                      Add ${(100 - subtotal).toFixed(2)} more for free shipping
                    </div>
                  )}
                  <div className="summary-row total">
                    <span>Total</span>
                    <span className="summary-total-price">${total.toFixed(2)}</span>
                  </div>
                  <button className="checkout-btn" onClick={handleCheckout}>
                    Checkout <ArrowRight />
                  </button>
                </div>
              </>
            )}
          </div>

        </div>
      </div>

      <Footer />
      <Toast message={toast.message} show={toast.show} />
    </div>
  );
}

export default ShopPage;
