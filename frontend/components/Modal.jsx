function Modal({
    title,
    children,
    onClose,
}) {
    const handleOverlayClick = (event) => {
        if (event.target === event.currentTarget) {
            onClose();
        }
    };

    return (
        <div
            className="modal-overlay"
            onClick={handleOverlayClick}
        >
            <div className="modal">
                <header className="modal-header">
                    <div className="modal-header-main">
                        <h2>{title}</h2>
                    </div>

                    <button
                        type="button"
                        className="modal-close"
                        onClick={onClose}
                        aria-label="Close modal"
                    >
                        ×
                    </button>
                </header>

                <div className="modal-content">
                    {children}
                </div>
            </div>
        </div>
    );
}

export default Modal;