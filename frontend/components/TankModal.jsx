import { useEffect, useState } from "react";

import { getMeasurementHistory } from "../api/measurements";
import { deleteDeposit } from "../api/deposits";

import { X } from "lucide-react";
import ConfirmModal from "./ConfirmModal";

function TankModal({ tank, onClose, onDeleted, onEdit }) {
    const [history, setHistory] = useState([]);
    const [loadingHistory, setLoadingHistory] = useState(true);

    const [showDeleteConfirmation, setShowDeleteConfirmation] =
        useState(false);

    const [deleting, setDeleting] = useState(false);

    useEffect(() => {
        const loadHistory = async () => {
            try {
                const data = await getMeasurementHistory(tank.id);

                setHistory(data);
            } catch (error) {
                console.error(error);
            } finally {
                setLoadingHistory(false);
            }
        };

        loadHistory();
    }, [tank.id]);

    const handleDelete = async () => {
        // Close confirmation modal immediately
        setShowDeleteConfirmation(false);

        // Show deleting state in TankModal
        setDeleting(true);

        try {
            await deleteDeposit(tank.id);

            // Tell Dashboard that deletion was successful
            onDeleted();
        } catch (error) {
            console.error("Error deleting deposit:", error);

            // If deletion fails, allow the user to try again
            setDeleting(false);
        }
    };

    const productName = tank.product?.name ?? "No disponible";

    const handleDownloadHistory = () => {
        if (!history.length) {
            return;
        }

        const rows = history.map((measurement) => {
            const fecha = new Date(measurement.measured_at).toLocaleString();
            const litros = measurement.liters ?? "";
            const producto = productName;

            return [fecha, litros, producto]
                .map((value) => `"${String(value).replace(/"/g, '""')}"`)
                .join(",");
        });

        const csv = [
            '"Fecha y hora","Litros","Producto"',
            ...rows,
        ].join("\n");

        const blob = new Blob(["\uFEFF" + csv], {
            type: "text/csv;charset=utf-8;",
        });

        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");

        link.href = url;
        link.download = `${tank.name.replace(/\s+/g, "-").toLowerCase()}-historial.csv`;
        link.click();

        URL.revokeObjectURL(url);
    };

    return (
        <>
            <div
                className="modal-overlay"
                onClick={onClose}
            >
                <div
                    className="tank-modal"
                    onClick={(event) =>
                        event.stopPropagation()
                    }
                >
                    <header className="modal-header tank-modal-header">
                        <div className="modal-header-main">
                            <h2>{tank.name}</h2>
                        </div>

                        <div className="modal-header-actions">
                            <button
                                type="button"
                                className="btn edit"
                                disabled={deleting}
                                onClick={() => onEdit?.(tank)}
                            >
                                Editar
                            </button>

                            <button
                                type="button"
                                className="btn delete"
                                onClick={() =>
                                    setShowDeleteConfirmation(true)
                                }
                                disabled={deleting}
                            >
                                {deleting
                                    ? "Eliminando..."
                                    : "Eliminar"}
                            </button>

                            <button
                                type="button"
                                className="modal-close"
                                onClick={onClose}
                                disabled={deleting}
                                aria-label="Cerrar modal"
                            >
                                <X size={22} strokeWidth={2.5} />
                            </button>
                        </div>
                    </header>

                    <section className="tank-specifications">
                        <p>
                            <strong>Producto:</strong>{" "}
                            {tank.product?.name ??
                                tank.product ??
                                "No disponible"}
                        </p>

                        <p>
                            <strong>Capacidad:</strong>{" "}
                            {tank.max_capacity?.toLocaleString()} L
                        </p>

                        <p>
                            <strong>Altura:</strong>{" "}
                            {tank.height} m
                        </p>

                        <p>
                            <strong>Diámetro:</strong>{" "}
                            {tank.diameter} m
                        </p>
                    </section>

                    <section className="tank-current-state">
                        <h3>Nivel actual</h3>

                        <strong>
                            {tank.measurement?.liters?.toLocaleString() ?? "—"} L
                        </strong>

                        <span>
                            {(tank.measurement?.percentage ?? 0).toFixed(1)}%
                        </span>
                    </section>

                    <section className="tank-history">
                        <div className="tank-history-header">
                            <h3>Historial</h3>

                            <button
                                type="button"
                                className="btn history-export-button"
                                onClick={handleDownloadHistory}
                                disabled={loadingHistory || !history.length}
                            >
                                Descargar CSV
                            </button>
                        </div>

                        {loadingHistory ? (
                            <p>Cargando historial...</p>
                        ) : (
                            history.map((measurement) => (
                                <div
                                    className="history-row"
                                    key={measurement.id}
                                >
                                    <span>
                                        {new Date(
                                            measurement.measured_at
                                        ).toLocaleString()}
                                    </span>

                                    <span>
                                        {measurement.liters?.toLocaleString()} L
                                    </span>

                                    <span>{productName}</span>
                                </div>
                            ))
                        )}
                    </section>
                </div>
            </div>

            {showDeleteConfirmation && (
                <ConfirmModal
                    title="Eliminar depósito"
                    message={`Estás seguro de que quieres eliminar el depósito ${tank.name}?`}
                    confirmText="Eliminar"
                    cancelText="Cancelar"
                    loading={deleting}
                    onCancel={() =>
                        setShowDeleteConfirmation(false)
                    }
                    onConfirm={handleDelete}
                />
            )}
        </>
    );
}

export default TankModal;