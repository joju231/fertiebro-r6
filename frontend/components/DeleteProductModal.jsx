import { useEffect, useState } from "react";

import { deleteProduct, getProducts } from "../api/products";
import Modal from "./Modal";

function DeleteProductModal({ onClose, onDeleted }) {
    const [products, setProducts] = useState([]);
    const [selectedProductId, setSelectedProductId] = useState("");
    const [loading, setLoading] = useState(false);
    const [loadingProducts, setLoadingProducts] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const loadProducts = async () => {
            try {
                setLoadingProducts(true);
                const data = await getProducts();
                setProducts(data);

                if (data.length > 0) {
                    setSelectedProductId(data[0].id);
                }
            } catch (error) {
                console.error(error);
                setError("No se pudieron cargar los productos");
            } finally {
                setLoadingProducts(false);
            }
        };

        loadProducts();
    }, []);

    const handleDelete = async () => {
        if (!selectedProductId) {
            setError("Debes seleccionar un producto");
            return;
        }

        setLoading(true);
        setError("");

        try {
            await deleteProduct(selectedProductId);

            if (onDeleted) {
                onDeleted();
            }
        } catch (error) {
            console.error(error);

            const message =
                error.response?.data?.message ||
                "No se pudo eliminar el producto";

            setError(message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <Modal title="Eliminar producto" onClose={onClose}>
            <div className="form-group">
                <label htmlFor="delete-product-select">
                    Producto
                </label>

                <select
                    id="delete-product-select"
                    value={selectedProductId}
                    onChange={(event) =>
                        setSelectedProductId(event.target.value)
                    }
                    disabled={loading || loadingProducts}
                >
                    {loadingProducts ? (
                        <option value="">
                            Cargando productos...
                        </option>
                    ) : products.length === 0 ? (
                        <option value="">
                            No hay productos disponibles
                        </option>
                    ) : (
                        products.map((product) => (
                            <option key={product.id} value={product.id}>
                                {product.name}
                            </option>
                        ))
                    )}
                </select>
            </div>

            {error && <p className="form-error">{error}</p>}

            <div className="modal-actions">
                <button
                    type="button"
                    className="btn"
                    onClick={onClose}
                    disabled={loading}
                >
                    Cancelar
                </button>

                <button
                    type="button"
                    className="btn delete"
                    onClick={handleDelete}
                    disabled={
                        loading ||
                        loadingProducts ||
                        !selectedProductId
                    }
                >
                    {loading ? "Eliminando..." : "Eliminar"}
                </button>
            </div>
        </Modal>
    );
}

export default DeleteProductModal;
