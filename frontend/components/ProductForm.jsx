import { useState } from "react";
import { createProduct } from "../api/products";
import { sanitizeInput } from "../src/sanitize";

import Modal from "./Modal";

function ProductForm({ onCreated, onCancel }) {
    const [name, setName] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleSubmit = async (event) => {
        event.preventDefault();

        setError("");

        const trimmedName = sanitizeInput(name);

        if (!trimmedName) {
            setError("Product name is required");
            return;
        }

        try {
            setLoading(true);

            const product = await createProduct({
                name: trimmedName,
            });

            setName("");

            if (onCreated) {
                onCreated(product);
            }
        } catch (error) {
            console.error(error);

            const message =
                error.response?.data?.message ||
                "Failed to create product";

            setError(message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <Modal
            title="Añadir producto"
            onClose={onCancel}
        >
            <form onSubmit={handleSubmit} className="modal-form">
                <div className="form-group">
                    <label htmlFor="product-name">
                        Producto
                    </label>

                    <input
                        id="product-name"
                        type="text"
                        value={name}
                        onChange={(event) =>
                            setName(sanitizeInput(event.target.value))
                        }
                        placeholder="Acido nítrico"
                        disabled={loading}
                    />
                </div>

                {error && (
                    <p className="form-error">
                        {error}
                    </p>
                )}

                <div className="modal-actions">
                    <button
                        type="button"
                        className="btn"
                        onClick={onCancel}
                        disabled={loading}
                    >
                        Cancelar
                    </button>

                    <button
                        type="submit"
                        className="btn add-product"
                        disabled={loading}
                    >
                        {loading ? "Creando..." : "Crear producto"}
                    </button>
                </div>
            </form>
        </Modal>
    );
}

export default ProductForm;