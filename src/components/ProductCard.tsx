import type { Product } from "../types";

interface ProductCardProps {
  product: Product;
  onUpdateQuantity: (
    productId: number,
    action: "increase" | "decrease"
  ) => void;
}

function ProductCard({ product, onUpdateQuantity }: ProductCardProps) {
  return (
    <article className="product-card">
      <div className="product-image">{product.emoji}</div>
      <h3 className="product-name">{product.name}</h3>
      <p className="product-price">${product.price.toFixed(2)}</p>
      <div className="quantity-controls">
        <button
          className="quantity-btn"
          onClick={() => onUpdateQuantity(product.id, "decrease")}
          aria-label="Decrease quantity"
        >
          −
        </button>
        <span className="quantity-display">{product.quantity}</span>
        <button
          className="quantity-btn"
          onClick={() => onUpdateQuantity(product.id, "increase")}
          aria-label="Increase quantity"
        >
          +
        </button>
      </div>
    </article>
  );
}

export default ProductCard;
