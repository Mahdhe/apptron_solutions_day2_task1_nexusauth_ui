import { useState } from "react";

/* ─── PRODUCT DATA ───────────────────────────────────────────────── */
export const PRODUCTS = [
  {
    id: 1,
    name: "Pro Wireless Headphones",
    category: "Electronics",
    price: 149.99,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=300&fit=crop&auto=format",
    desc: "Noise-cancelling, 40hr battery",
    badge: "Best Seller",
  },
  {
    id: 2,
    name: "Mechanical Keyboard",
    category: "Electronics",
    price: 89.99,
    image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400&h=300&fit=crop&auto=format",
    desc: "RGB backlit, tactile switches",
    badge: null,
  },
  {
    id: 3,
    name: "Smart Watch Series X",
    category: "Electronics",
    price: 299.99,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=300&fit=crop&auto=format",
    desc: "Health tracking, GPS, AMOLED",
    badge: "New",
  },
  {
    id: 4,
    name: "Leather Wallet",
    category: "Accessories",
    price: 45.00,
    image: "https://images.unsplash.com/photo-1627123424574-724758594e93?w=400&h=300&fit=crop&auto=format",
    desc: "Full-grain leather, RFID block",
    badge: null,
  },
  {
    id: 5,
    name: "Running Shoes",
    category: "Footwear",
    price: 129.99,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=300&fit=crop&auto=format",
    desc: "Lightweight foam sole, breathable",
    badge: "Sale",
  },
  {
    id: 6,
    name: "Backpack Pro",
    category: "Accessories",
    price: 79.99,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=300&fit=crop&auto=format",
    desc: "15\" laptop sleeve, USB port",
    badge: null,
  },
  {
    id: 7,
    name: "Coffee Maker Deluxe",
    category: "Kitchen",
    price: 199.99,
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&h=300&fit=crop&auto=format",
    desc: "Built-in grinder, 12-cup carafe",
    badge: null,
  },
  {
    id: 8,
    name: "Yoga Mat Premium",
    category: "Sports",
    price: 58.00,
    image: "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=400&h=300&fit=crop&auto=format",
    desc: "Non-slip, 6mm thick, carry strap",
    badge: null,
  },
  {
    id: 9,
    name: "Desk Lamp LED",
    category: "Home",
    price: 39.99,
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400&h=300&fit=crop&auto=format",
    desc: "Adjustable color temp, USB-C",
    badge: null,
  },
  {
    id: 10,
    name: "Bluetooth Speaker",
    category: "Electronics",
    price: 69.99,
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400&h=300&fit=crop&auto=format",
    desc: "360° sound, IPX7 waterproof",
    badge: "Hot",
  },
  {
    id: 11,
    name: "Sunglasses Classic",
    category: "Accessories",
    price: 55.00,
    image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&h=300&fit=crop&auto=format",
    desc: "UV400 protection, polarized",
    badge: null,
  },
  {
    id: 12,
    name: "Water Bottle 1L",
    category: "Sports",
    price: 29.99,
    image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400&h=300&fit=crop&auto=format",
    desc: "Insulated 24hr cold, leak-proof",
    badge: null,
  },
];

export const ALL_CATEGORIES = ["All", ...Array.from(new Set(PRODUCTS.map(p => p.category)))];

/* ─── CART HOOK ──────────────────────────────────────────────────── */
function useCart() {
  const [cartItems, setCartItems] = useState([]);

  const addToCart = (product) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId) => {
    setCartItems(prev => prev.filter(item => item.id !== productId));
  };

  const updateQuantity = (productId, newQty) => {
    if (newQty <= 0) {
      removeFromCart(productId);
      return;
    }
    setCartItems(prev =>
      prev.map(item =>
        item.id === productId ? { ...item, quantity: newQty } : item
      )
    );
  };

  const clearCart = () => setCartItems([]);

  const itemCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal  = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping  = subtotal > 100 ? 0 : subtotal > 0 ? 9.99 : 0;
  const total     = subtotal + shipping;

  return { cartItems, addToCart, removeFromCart, updateQuantity, clearCart, itemCount, subtotal, shipping, total };
}

export default useCart;