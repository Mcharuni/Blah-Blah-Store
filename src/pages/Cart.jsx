import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Cart() {
    const { cart, updateQuantity, removeFromCart, clearCart, grandTotal } =
        useCart();
    const [orderConfirmed, setOrderConfirmed] = useState(false);
    const [confirmedSummary, setConfirmedSummary] = useState(null);
    const navigate = useNavigate();

    const handleConfirmOrder = () => {
        const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);
        setConfirmedSummary({
            orderId: `BBS-${Math.floor(100000 + Math.random() * 900000)}`,
            itemCount,
            total: grandTotal.toFixed(2),
        });
        clearCart();
        setOrderConfirmed(true);
    };

    const handleClosePopup = () => {
        setOrderConfirmed(false);
        navigate("/");
    };

    if (cart.length === 0 && !orderConfirmed) {
        return (
            <section className="container status-box empty-cart-box">
                <p className="eyebrow">YOUR BAG IS EMPTY</p>
                <h2>Nothing added just yet</h2>
                <p className="status-text">
                    Explore the catalog to add clothing, accessories, or everyday tech.
                </p>
                <Link to="/" className="btn btn-primary">
                    Continue Shopping
                </Link>
            </section>
        );
    }

    return (
        <section className="container">
            {!orderConfirmed && (
                <>
                    <div className="cart-header">
                        <div>
                            <p className="eyebrow">CHECKOUT PREVIEW</p>
                            <h1 className="page-heading">Shopping Bag</h1>
                        </div>
                        <button type="button" className="btn btn-outline" onClick={clearCart}>
                            Clear All
                        </button>
                    </div>

                    <div className="cart-layout">
                        <div className="cart-items">
                            {cart.map((item) => (
                                <article key={item.id} className="cart-row">
                                    <Link to={`/product/${item.id}`} className="cart-thumb-box">
                                        <img src={item.image} alt={item.title} />
                                    </Link>

                                    <div className="cart-row-info">
                                        <span className="product-category">{item.category}</span>
                                        <Link to={`/product/${item.id}`} className="cart-row-title">
                                            {item.title}
                                        </Link>
                                        <p className="cart-unit-price">
                                            ${item.price.toFixed(2)} each
                                        </p>

                                        <div className="qty-controls">
                                            <button
                                                type="button"
                                                className="qty-btn"
                                                onClick={() => updateQuantity(item.id, -1)}
                                                aria-label="Decrease quantity"
                                            >
                                                &minus;
                                            </button>
                                            <span className="qty-value">{item.quantity}</span>
                                            <button
                                                type="button"
                                                className="qty-btn"
                                                onClick={() => updateQuantity(item.id, 1)}
                                                aria-label="Increase quantity"
                                            >
                                                +
                                            </button>
                                            <button
                                                type="button"
                                                className="remove-btn"
                                                onClick={() => removeFromCart(item.id)}
                                            >
                                                Remove
                                            </button>
                                        </div>
                                    </div>

                                    <div className="cart-subtotal">
                                        ${(item.price * item.quantity).toFixed(2)}
                                    </div>
                                </article>
                            ))}
                        </div>

                        <aside className="cart-summary">
                            <h2>Order Summary</h2>
                            <div className="summary-line">
                                <span>Items Subtotal</span>
                                <span>${grandTotal.toFixed(2)}</span>
                            </div>
                            <div className="summary-line">
                                <span>Standard Shipping</span>
                                <span className="free-tag">Complimentary</span>
                            </div>
                            <hr className="divider" />
                            <div className="summary-line summary-total">
                                <span>Total</span>
                                <span>${grandTotal.toFixed(2)}</span>
                            </div>

                            <div className="summary-actions">
                                <button
                                    type="button"
                                    className="btn btn-primary btn-block"
                                    onClick={handleConfirmOrder}
                                >
                                    Confirm Order
                                </button>
                                <Link to="/" className="btn btn-outline btn-block">
                                    Continue Shopping
                                </Link>
                            </div>
                        </aside>
                    </div>
                </>
            )}

            {/* Order Confirmed Pop-up Modal */}
            {orderConfirmed && confirmedSummary && (
                <div
                    className="modal-backdrop"
                    role="dialog"
                    aria-modal="true"
                    aria-labelledby="order-modal-title"
                >
                    <div className="modal-card">
                        <div className="modal-check">&#10003;</div>
                        <p className="eyebrow">ORDER CONFIRMED</p>
                        <h2 id="order-modal-title">Thank you for shopping with Blah Blah Store!</h2>
                        <p className="status-text">
                            Your order <strong>#{confirmedSummary.orderId}</strong> for{" "}
                            <strong>
                                {confirmedSummary.itemCount}{" "}
                                {confirmedSummary.itemCount === 1 ? "item" : "items"}
                            </strong>{" "}
                            (Total: <strong>${confirmedSummary.total}</strong>) has been
                            placed successfully.
                        </p>
                        <button
                            type="button"
                            className="btn btn-primary btn-block"
                            onClick={handleClosePopup}
                        >
                            Continue Shopping
                        </button>
                    </div>
                </div>
            )}
        </section>
    );
}