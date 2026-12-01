import { Heart, ShoppingBag, Eye } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import type { Product } from "../types/product";
import { useCartStore } from "../stores/cart.store";
import { useWishlistStore } from "../stores/wishlist.store";
export function ProductCard({
  product,
  quickView,
}: {
  product: Product;
  quickView?: (p: Product) => void;
}) {
  const add = useCartStore((s) => s.add);
  const { items, toggle } = useWishlistStore();
  const wished = items.some((p) => p.id === product.id);
  return (
    <motion.article
      className="product-card"
      initial={{ opacity: 0, y: 8 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
    >
      <div className="product-media">
        <Link to={"/product/" + product.slug}>
          <img
            src={product.imageUrl}
            alt={product.name}
            loading="lazy"
            onError={(e) => {
              e.currentTarget.src = "/images/products/fallback.svg";
            }}
          />
        </Link>
        <div className="badges">
          {product.newArrival && <span>New</span>}
          {product.bestseller && <span>Best seller</span>}
        </div>
        <button
          className={"icon-btn wish " + (wished ? "active" : "")}
          onClick={() => toggle(product)}
          aria-label="Toggle wishlist"
        >
          <Heart size={18} fill={wished ? "currentColor" : "none"} />
        </button>
        <button className="quick" onClick={() => quickView?.(product)}>
          <Eye size={16} /> Quick view
        </button>
      </div>
      <div className="product-info">
        <p className="eyebrow">{product.category}</p>
        <Link to={"/product/" + product.slug}>
          <h3>{product.name}</h3>
        </Link>
        <div className="price">
          <strong>₹{product.sellingPrice.toLocaleString("en-IN")}</strong>
          <s>₹{product.originalPrice.toLocaleString("en-IN")}</s>
          <em>{product.discountPercentage}% off</em>
        </div>
        <button className="add-link" onClick={() => add(product)}>
          <ShoppingBag size={16} /> Add to bag
        </button>
      </div>
    </motion.article>
  );
}
