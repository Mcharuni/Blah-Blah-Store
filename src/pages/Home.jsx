import { useState, useEffect, useMemo } from "react";
import ProductCard from "../components/ProductCard";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";
import {
    FALLBACK_PRODUCTS,
    FALLBACK_CATEGORIES,
} from "../data/fallbackProducts";

export default function Home() {
    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [selectedCategory, setSelectedCategory] = useState("all");
    const [searchQuery, setSearchQuery] = useState("");
    const [sortOrder, setSortOrder] = useState("default");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const fetchStoreData = async () => {
        setLoading(true);
        setError("");
        try {
            const [prodRes, catRes] = await Promise.all([
                fetch("https://fakestoreapi.com/products"),
                fetch("https://fakestoreapi.com/products/categories"),
            ]);

            if (!prodRes.ok || !catRes.ok) {
                throw new Error("Could not fetch products from the store API.");
            }

            const [prodData, catData] = await Promise.all([
                prodRes.json(),
                catRes.json(),
            ]);

            setProducts(prodData);
            setCategories(catData);
        } catch (err) {
            console.warn("Fake Store API unreachable, loading local catalog:", err);
            setProducts(FALLBACK_PRODUCTS);
            setCategories(FALLBACK_CATEGORIES);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchStoreData();
    }, []);

    const displayedProducts = useMemo(() => {
        return products
            .filter((item) =>
                selectedCategory === "all" ? true : item.category === selectedCategory
            )
            .filter((item) =>
                item.title.toLowerCase().includes(searchQuery.trim().toLowerCase())
            )
            .sort((a, b) => {
                if (sortOrder === "price-asc") return a.price - b.price;
                if (sortOrder === "price-desc") return b.price - a.price;
                return 0;
            });
    }, [products, selectedCategory, searchQuery, sortOrder]);

    if (loading) return <Loader text="Loading curated essentials..." />;
    if (error) return <ErrorMessage message={error} onRetry={fetchStoreData} />;

    return (
        <section className="container">
            <div className="catalog-intro">
                <div>
                    <p className="eyebrow">SEASONAL EDIT</p>
                    <h1 className="page-heading">Everyday Objects &amp; Apparel</h1>
                </div>
                <p className="result-count">
                    Showing {displayedProducts.length} of {products.length} pieces
                </p>
            </div>

            <div className="toolbar">
                <div className="category-pills" role="group" aria-label="Filter by category">
                    <button
                        type="button"
                        className={`pill ${selectedCategory === "all" ? "active" : ""}`}
                        onClick={() => setSelectedCategory("all")}
                    >
                        All
                    </button>
                    {categories.map((cat) => (
                        <button
                            key={cat}
                            type="button"
                            className={`pill ${selectedCategory === cat ? "active" : ""}`}
                            onClick={() => setSelectedCategory(cat)}
                        >
                            {cat}
                        </button>
                    ))}
                </div>

                <div className="search-sort-group">
                    <input
                        type="search"
                        placeholder="Search catalog..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        aria-label="Search products by title"
                        className="control-input"
                    />

                    <select
                        value={sortOrder}
                        onChange={(e) => setSortOrder(e.target.value)}
                        aria-label="Sort products by price"
                        className="control-select"
                    >
                        <option value="default">Sort: Featured</option>
                        <option value="price-asc">Price: Low &rarr; High</option>
                        <option value="price-desc">Price: High &rarr; Low</option>
                    </select>
                </div>
            </div>

            {displayedProducts.length === 0 ? (
                <div className="status-box">
                    <p className="status-text">No items matched your current filter.</p>
                    <button
                        type="button"
                        className="btn btn-outline"
                        onClick={() => {
                            setSelectedCategory("all");
                            setSearchQuery("");
                            setSortOrder("default");
                        }}
                    >
                        Reset Filters
                    </button>
                </div>
            ) : (
                <div className="products-grid">
                    {displayedProducts.map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            )}
        </section>
    );
}