import TankLevel from "./TankLevel";

function TankCard({ tank, onClick }) {
    return (
        <article
            className="tank-card"
            onClick={() => onClick(tank)}
        >
            <header className="tank-card-header">
                <h2>{tank.name}</h2>
            </header>

            <TankLevel percentage={tank.measurement?.percentage} />

            <div className="tank-info">
                <strong>
                    {tank.measurement?.liters?.toLocaleString() ?? "—"} L
                </strong>

                <span>
                    {tank.product?.name ?? tank.product ?? "No product"}
                </span>
            </div>
        </article>
    );
}

export default TankCard;