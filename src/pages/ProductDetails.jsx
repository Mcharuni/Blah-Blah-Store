import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";
import { FALLBACK_PRODUCTS } from "../data/fallbackProducts";

export default function ProductDetails() {
    const { id } = useParams();
    const { addToCart } = useCart();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [addedNotice, setAddedNotice] = useState(false);

    useEffect(() => {
        let isMounted = true;
        const fetchProduct = async () => {
            setLoading(true);
            setError("");
            try {
                const res = await fetch(`https://fakestoreapi.com/products/${id}`);
                if (!res.ok) throw new Error("Product could not be found.");
                const data = await res.json();
                if (isMounted) setProduct(data);
            } catch (err) {
                const fallbackItem = FALLBACK_PRODUCTS.find(
                    (item) => String(item.id) === String(id)
                );
                if (isMounted) {
                    if (fallbackItem) {
                        setProduct(fallbackItem);
                    } else {
                        setError(err.message || "Error loading product.");
                    }
                }
            } finally {
                if (isMounted) setLoading(false);
            }
        };

        fetchProduct();
        return () => {
            isMounted = false;
        };
    }, [id]);

    const handleAdd = () => {
        addToCart(product);
        setAddedNotice(true);
        setTimeout(() => setAddedNotice(false), 1400);
    };

    if (loading) return <Loader text="Loading item details..." />;
    if (error) return <ErrorMessage message={error} />;
    if (!product) return null;

    return (
        <section className="container">
            <Link to="/" className="back-link">
                &larr; Back to Catalog
            </Link>

            <div className="details-layout">
                <div className="details-image-stage">
                    <img src={product.image} alt={product.title} />
                </div>

                <div className="details-content">
                    <span className="eyebrow">{product.category}</span>
                    <h1 className="details-title">{product.title}</h1>

                    {product.rating && (
                        <p className="details-rating">
                            &#9733; {product.rating.rate} out of 5 &middot;{" "}
                            <span>{product.rating.count} verified reviews</span>
                        </p>
                    )}

                    <p className="details-price">${product.price.toFixed(2)}</p>

                    <p className="details-desc">{product.description}</p>

                    <div className="details-actions">
                        <button
                            type="button"
                            className={`btn btn-lg ${addedNotice ? "btn-added" : "btn-primary"}`}
                            onClick={handleAdd}
                        >
                            {addedNotice ? "Added to Bag ✓" : "Add to Bag"}
                        </button>
                        <Link to="/cart" className="btn btn-outline btn-lg">
                            View Bag
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
}