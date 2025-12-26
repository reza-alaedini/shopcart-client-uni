import { useState, useEffect } from "react";
import LoginForm from "./components/LoginForm";
import Header from "./components/Header";
import ProductGrid from "./components/ProductGrid";
import CartModal from "./components/CartModal";
import type { Product } from "./types";

const initialProducts: Product[] = [
  {
    id: 1,
    name: "Wireless Headphones",
    price: 79.99,
    quantity: 0,
    emoji: "🎧",
  },
  { id: 2, name: "Smart Watch", price: 199.99, quantity: 0, emoji: "⌚" },
  { id: 3, name: "Laptop Stand", price: 49.99, quantity: 0, emoji: "💻" },
  {
    id: 4,
    name: "Mechanical Keyboard",
    price: 129.99,
    quantity: 0,
    emoji: "⌨️",
  },
];

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [theme, setTheme] = useState<"light" | "dark">("light");

  // Load theme from localStorage
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme") as "light" | "dark" | null;
    if (savedTheme) {
      setTheme(savedTheme);
      document.documentElement.setAttribute("data-theme", savedTheme);
    }
  }, []);

  // Load cart from localStorage
  useEffect(() => {
    if (isLoggedIn) {
      try {
        const savedCart = localStorage.getItem("shoppingCart");
        if (savedCart) {
          const cartData = JSON.parse(savedCart);
          setProducts((prev) =>
            prev.map((product) => {
              const saved = cartData.find((p: Product) => p.id === product.id);
              return saved ? { ...product, quantity: saved.quantity } : product;
            })
          );
        }
      } catch (error) {
        console.error("Error loading cart:", error);
      }
    }
  }, [isLoggedIn]);

  // Save cart to localStorage
  useEffect(() => {
    if (isLoggedIn) {
      try {
        const cartData = products.map((p) => ({
          id: p.id,
          quantity: p.quantity,
        }));
        localStorage.setItem("shoppingCart", JSON.stringify(cartData));
      } catch (error) {
        console.error("Error saving cart:", error);
      }
    }
  }, [products, isLoggedIn]);

  const handleLogin = (email: string) => {
    console.log("[Login] Success:", email);
    setIsLoggedIn(true);
  };

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    document.documentElement.setAttribute("data-theme", newTheme);
    localStorage.setItem("theme", newTheme);
  };

  const updateQuantity = (
    productId: number,
    action: "increase" | "decrease"
  ) => {
    setProducts((prev) =>
      prev.map((product) => {
        if (product.id === productId) {
          const newQuantity =
            action === "increase"
              ? product.quantity + 1
              : Math.max(0, product.quantity - 1);
          return { ...product, quantity: newQuantity };
        }
        return product;
      })
    );
  };

  const getTotalItems = () => products.reduce((sum, p) => sum + p.quantity, 0);

  if (!isLoggedIn) {
    return <LoginForm onLogin={handleLogin} />;
  }

  return (
    <div className="app-container">
      <Header
        cartItemCount={getTotalItems()}
        onCartClick={() => setIsCartOpen(true)}
        onThemeToggle={toggleTheme}
      />

      <main className="main-content">
        <h2 className="section-title">Featured Products</h2>
        <ProductGrid products={products} onUpdateQuantity={updateQuantity} />
      </main>

      <CartModal
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        products={products.filter((p) => p.quantity > 0)}
      />
    </div>
  );
}

export default App;
