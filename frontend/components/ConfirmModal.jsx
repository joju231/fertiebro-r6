import Modal from "./Modal";

function ConfirmModal({
    title,
    message,
    confirmText = "Confirmar",
    cancelText = "Cancelar",
    onConfirm,
    onCancel,
    loading = false,
}) {
    return (
        <Modal
            title={title}
            onClose={onCancel}
        >
            <p className="confirm-message">
                {message}
            </p>

            <div className="modal-actions">
                <button
                    type="button"
                    className="btn"
                    onClick={onCancel}
                    disabled={loading}
                >
                    {cancelText}
                </button>

                <button
                    type="button"
                    className="btn delete"
                    onClick={onConfirm}
                    disabled={loading}
                >
                    {loading
                        ? "Procesando..."
                        : confirmText}
                </button>
            </div>
        </Modal>
    );
}

export default ConfirmModal;