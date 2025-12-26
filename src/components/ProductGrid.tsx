import type { Product } from "../types";
import ProductCard from "./ProductCard";

interface ProductGridProps {
  products: Product[];
  onUpdateQuantity: (
    productId: number,
    action: "increase" | "decrease"
  ) => void;
}

function ProductGrid({ products, onUpdateQuantity }: ProductGridProps) {
  return (
    <div className="product-grid">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          onUpdateQuantity={onUpdateQuantity}
        />
      ))}
    </div>
  );
}

export default ProductGrid;
