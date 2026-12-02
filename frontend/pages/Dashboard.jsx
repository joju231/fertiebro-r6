import {
    useCallback,
    useEffect,
    useState,
} from "react";

import useTankWebSocket from "../hooks/useTankWebSocket";

import TankCard from "../components/TankCard";
import TankModal from "../components/TankModal";
import ProductForm from "../components/ProductForm";
import DeleteProductModal from "../components/DeleteProductModal";
import TankForm from "../components/TankForm";

import { getDeposits } from "../api/deposits";
import { sanitizeInput } from "../src/sanitize";

function Dashboard() {
    const [tanks, setTanks] = useState([]);
    const [selectedTankId, setSelectedTankId] =
        useState(null);
    const [searchTerm, setSearchTerm] = useState("");

    const [showProductForm, setShowProductForm] =
        useState(false);
    const [showDeleteProductForm, setShowDeleteProductForm] =
        useState(false);
    const [showTankForm, setShowTankForm] =
        useState(false);
    const [editingTank, setEditingTank] =
        useState(null);

    const loadTanks = async () => {
        try {
            const data = await getDeposits();

            setTanks(data);
        } catch (error) {
            console.error(error);
        }
    };

    const handleMeasurement = useCallback((data) => {
        if (data.type !== "tank.measurement") {
            return;
        }

        setTanks((previousTanks) =>
            previousTanks.map((tank) => {
                if (tank.id !== data.depositId) {
                    return tank;
                }

                return {
                    ...tank,
                    measurement: data.measurement,
                };
            })
        );
    }, []);

    useTankWebSocket(handleMeasurement);

    useEffect(() => {
        loadTanks();
    }, []);

    const selectedTank = tanks.find(
        (tank) => tank.id === selectedTankId
    );

    const filteredTanks = tanks.filter((tank) =>
        tank.name
            .toLowerCase()
            .includes(searchTerm.trim().toLowerCase())
    );

    return (
        <main className="dashboard">
            <header className="dashboard-header">
                <h1>Monitorización de los depósitos</h1>

                <div className="dashboard-controls">
                    <input
                        className="dashboard-search"
                        type="search"
                        value={searchTerm}
                        onChange={(event) =>
                            setSearchTerm(
                                sanitizeInput(event.target.value)
                            )
                        }
                        placeholder="Buscar depósito por nombre"
                        aria-label="Buscar depósito por nombre"
                    />

                    <button
                        className="btn add-product"
                        onClick={() => setShowProductForm(true)}
                    >
                        Añadir producto
                    </button>

                    <button
                        className="btn delete"
                        onClick={() => setShowDeleteProductForm(true)}
                    >
                        Eliminar producto
                    </button>

                    <button
                        className="btn add-tank"
                        onClick={() => {
                            setEditingTank(null);
                            setShowTankForm(true);
                        }}
                    >
                        Añadir depósito
                    </button>
                </div>
            </header>

            <section className="tank-grid">
                {filteredTanks.map((tank) => (
                    <TankCard
                        key={tank.id}
                        tank={tank}
                        onClick={() =>
                            setSelectedTankId(tank.id)
                        }
                    />
                ))}
            </section>

            {selectedTank && (
                <TankModal
                    tank={selectedTank}
                    onClose={() =>
                        setSelectedTankId(null)
                    }
                    onEdit={(tank) => {
                        setSelectedTankId(null);
                        setEditingTank(tank);
                        setShowTankForm(true);
                    }}
                    onDeleted={async () => {
                        setSelectedTankId(null);
                        await loadTanks();
                    }}
                />
            )}

            {showProductForm && (
                <ProductForm
                    onCreated={() => {
                        setShowProductForm(false);
                    }}
                    onCancel={() =>
                        setShowProductForm(false)
                    }
                />
            )}

            {showDeleteProductForm && (
                <DeleteProductModal
                    onClose={() => setShowDeleteProductForm(false)}
                    onDeleted={async () => {
                        setShowDeleteProductForm(false);
                        await loadTanks();
                    }}
                />
            )}

            {showTankForm && (
                <TankForm
                    tank={editingTank}
                    onCreated={async () => {
                        setShowTankForm(false);
                        setEditingTank(null);
                        await loadTanks();
                    }}
                    onUpdated={async () => {
                        setShowTankForm(false);
                        setEditingTank(null);
                        await loadTanks();
                    }}
                    onCancel={() => {
                        setShowTankForm(false);
                        setEditingTank(null);
                    }}
                />
            )}
        </main>
    );
}

export default Dashboard;