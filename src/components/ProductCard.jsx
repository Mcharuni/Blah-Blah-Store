import { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

const PLACEHOLDER_IMG =
    "data:image/svg+xml;utf8," +
    encodeURIComponent(
        `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 400 400">
      <rect width="400" height="400" fill="#f2eee8"/>
      <text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="#78716c" font-family="sans-serif" font-size="18" font-weight="600">Blah Blah Store</text>
    </svg>`
    );

export default function ProductCard({ product }) {
    const { addToCart } = useCart();
    const [justAdded, setJustAdded] = useState(false);

    const handleAdd = () => {
        addToCart(product);
        setJustAdded(true);
        setTimeout(() => setJustAdded(false), 1100);
    };

    return (
        <article className="product-card">
            <Link to={`/product/${product.id}`} className="product-image-wrap">
                <img
                    src={product.image}
                    alt={product.title}
                    loading="lazy"
                    onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = PLACEHOLDER_IMG;
                    }}
                />
            </Link>

            <div className="product-body">
                <div className="product-top-meta">
                    <span className="product-category">{product.category}</span>
                    {product.rating && (
                        <span className="product-rating">
                            &#9733; {product.rating.rate}
                        </span>
                    )}
                </div>

                <Link to={`/product/${product.id}`} className="product-title">
                    {product.title}
                </Link>

                <div className="product-footer">
                    <span className="product-price">${product.price.toFixed(2)}</span>
                    <button
                        type="button"
                        className={`btn ${justAdded ? "btn-added" : "btn-primary"}`}
                        onClick={handleAdd}
                    >
                        {justAdded ? "Added ✓" : "+ Add"}
                    </button>
                </div>
            </div>
        </article>
    );
}