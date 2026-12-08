import { Link } from "react-router-dom";

export default function NotFound() {
    return (
        <section className="container status-box">
            <p className="eyebrow">404 ERROR</p>
            <h1>Page not found</h1>
            <p className="status-text">
                The link you followed may be broken or the item no longer exists.
            </p>
            <Link to="/" className="btn btn-primary">
                Return to Catalog
            </Link>
        </section>
    );
}