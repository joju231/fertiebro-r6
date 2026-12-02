import { useEffect, useState } from "react";

import { createDeposit, updateDeposit } from "../api/deposits";
import { getProducts } from "../api/products";
import { sanitizeInput } from "../src/sanitize";
import Modal from "./Modal";

function TankForm({ tank = null, onCreated, onUpdated, onCancel }) {
    const isEditing = Boolean(tank);

    const [formData, setFormData] = useState({
        name: "",
        height: "",
        diameter: "",
        max_capacity: "",
        current_product_id: "",
    });

    const [products, setProducts] = useState([]);

    const [loadingProducts, setLoadingProducts] =
        useState(true);

    const [loading, setLoading] =
        useState(false);

    const [error, setError] =
        useState("");

    useEffect(() => {
        const loadProducts = async () => {
            try {
                setLoadingProducts(true);

                const data = await getProducts();

                setProducts(data);

                if (tank) {
                    setFormData({
                        name: tank.name || "",
                        height: tank.height ?? "",
                        diameter: tank.diameter ?? "",
                        max_capacity: tank.max_capacity ?? "",
                        current_product_id:
                            tank.product?.id || tank.current_product_id || "",
                    });
                }
            } catch (error) {
                console.error(error);

                setError(
                    "Failed to load products"
                );
            } finally {
                setLoadingProducts(false);
            }
        };

        loadProducts();
    }, [tank]);

    const handleChange = (event) => {
        const { name, value } = event.target;

        setFormData((previous) => ({
            ...previous,
            [name]: value,
        }));
    };

    const handleSubmit = async (event) => {
        event.preventDefault();

        setError("");

        const sanitizedName = sanitizeInput(formData.name);

        if (!sanitizedName) {
            setError("Deposit name is required");
            return;
        }

        if (!formData.height) {
            setError("Height is required");
            return;
        }

        if (!formData.diameter) {
            setError("Diameter is required");
            return;
        }

        if (!formData.max_capacity) {
            setError("Maximum capacity is required");
            return;
        }

        if (!formData.current_product_id) {
            setError("Product is required");
            return;
        }

        try {
            setLoading(true);

            const payload = {
                name: sanitizedName,
                height: Number(formData.height),
                diameter: Number(formData.diameter),
                max_capacity: Number(
                    formData.max_capacity
                ),
                current_product_id:
                    formData.current_product_id,
            };

            const deposit = isEditing
                ? await updateDeposit(tank.id, payload)
                : await createDeposit(payload);

            if (isEditing && onUpdated) {
                onUpdated(deposit);
                return;
            }

            if (onCreated) {
                onCreated(deposit);
            }
        } catch (error) {
            console.error(error);

            const message =
                error.response?.data?.message ||
                (isEditing ? "Failed to update deposit" : "Failed to create deposit");

            setError(message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <Modal
            title={isEditing ? "Editar depósito" : "Añadir depósito"}
            onClose={onCancel}
        >
            <form onSubmit={handleSubmit} className="modal-form">
                <div className="form-group">
                    <label htmlFor="deposit-name">
                        Nombre
                    </label>

                    <input
                        id="deposit-name"
                        name="name"
                        type="text"
                        value={formData.name}
                        onChange={(event) => {
                            setFormData((previous) => ({
                                ...previous,
                                name: sanitizeInput(event.target.value),
                            }));
                        }}
                        placeholder="AC-04"
                        disabled={loading}
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="deposit-height">
                        Altura (m)
                    </label>

                    <input
                        id="deposit-height"
                        name="height"
                        type="number"
                        step="0.01"
                        min="0"
                        value={formData.height}
                        onChange={handleChange}
                        placeholder="6.5"
                        disabled={loading}
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="deposit-diameter">
                        Diámetro (m)
                    </label>

                    <input
                        id="deposit-diameter"
                        name="diameter"
                        type="number"
                        step="0.01"
                        min="0"
                        value={formData.diameter}
                        onChange={handleChange}
                        placeholder="4.2"
                        disabled={loading}
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="deposit-capacity">
                        Capacidad máxima (L)
                    </label>

                    <input
                        id="deposit-capacity"
                        name="max_capacity"
                        type="number"
                        step="0.01"
                        min="0"
                        value={formData.max_capacity}
                        onChange={handleChange}
                        placeholder="90000"
                        disabled={loading}
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="deposit-product">
                        Producto
                    </label>

                    <select
                        id="deposit-product"
                        name="current_product_id"
                        value={formData.current_product_id}
                        onChange={handleChange}
                        disabled={loading || loadingProducts}
                    >
                        <option value="">
                            {loadingProducts
                                ? "Cargando productos..."
                                : "Seleccionar producto"}
                        </option>

                        {products.map((product) => (
                            <option
                                key={product.id}
                                value={product.id}
                            >
                                {product.name}
                            </option>
                        ))}
                    </select>
                </div>

                {error && <p className="form-error">{error}</p>}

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
                        className="btn add-tank"
                        disabled={loading || loadingProducts}
                    >
                        {loading
                            ? isEditing ? "Guardando..." : "Creando..."
                            : isEditing ? "Guardar cambios" : "Crear depósito"}
                    </button>
                </div>
            </form>
        </Modal>
    );
}

export default TankForm;