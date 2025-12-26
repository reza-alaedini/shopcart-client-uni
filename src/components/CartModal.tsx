import { useEffect } from "react";
import type { Product } from "../types";

interface CartModalProps {
  isOpen: boolean;
  onClose: () => void;
  products: Product[];
}

function CartModal({ isOpen, onClose, products }: CartModalProps) {
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };

    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [isOpen, onClose]);

  const getTotalPrice = () => {
    return products.reduce((sum, p) => sum + p.price * p.quantity, 0);
  };

  if (!isOpen) return null;

  return (
    <div className="cart-modal" onClick={onClose}>
      <div className="cart-modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="cart-modal-header">
          <h3>Shopping Cart</h3>
          <button
            className="close-button"
            onClick={onClose}
            aria-label="Close cart"
          >
            &times;
          </button>
        </div>
        <div className="cart-items">
          {products.length === 0 ? (
            <p className="cart-empty">Your cart is empty</p>
          ) : (
            products.map((product) => (
              <div key={product.id} className="cart-item">
                <div className="cart-item-info">
                  <div className="cart-item-name">{product.name}</div>
                  <div className="cart-item-quantity">
                    Quantity: {product.quantity}
                  </div>
                </div>
                <div className="cart-item-price">
                  ${(product.price * product.quantity).toFixed(2)}
                </div>
              </div>
            ))
          )}
        </div>
        <div className="cart-total">
          <strong>Total:</strong>
          <span>${getTotalPrice().toFixed(2)}</span>
        </div>
      </div>
    </div>
  );
}

export default CartModal;
