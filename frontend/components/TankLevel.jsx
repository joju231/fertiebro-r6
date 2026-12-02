function TankLevel({ percentage }) {
    const safePercentage = Math.min(
        100,
        Math.max(0, percentage ?? 0)
    );

    return (
        <div className="tank">
            <div
                className="tank-liquid"
                style={{
                    height: `${safePercentage}%`,
                }}
            />

            <div className="tank-percentage">
                {safePercentage.toFixed(1)}%
            </div>
        </div>
    );
}

export default TankLevel;