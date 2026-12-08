export default function ErrorMessage({ message, onRetry }) {
    return (
        <div className="status-box error-box" role="alert">
            <p className="error-title">Unable to reach the catalog</p>
            <p className="status-text">{message || "Please check your connection and try again."}</p>
            {onRetry && (
                <button type="button" className="btn btn-primary" onClick={onRetry}>
                    Reload Catalog
                </button>
            )}
        </div>
    );
}