const { broadcast } = require("../websocket");

const broadcastMeasurement = ({
    depositId,
    measurement
}) => {
    broadcast({
        type: "tank.measurement",
        depositId,
        measurement
    });
};

module.exports = {
    broadcastMeasurement
};