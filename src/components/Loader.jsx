export default function Loader({ text = "Curating collection..." }) {
    return (
        <div className="status-box" role="status" aria-live="polite">
            <div className="spinner"></div>
            <p className="status-text">{text}</p>
        </div>
    );
}