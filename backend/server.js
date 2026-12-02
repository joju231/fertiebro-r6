const http = require("http");
const app = require("./app");

const { initWebSocket } = require("./websocket/index.js");

const {
    startMeasurementSimulator,
} = require("./services/measurementSimulator.service.js");

const depositModel = require("./models/deposit.model.js");

const PORT = process.env.PORT;

const server = http.createServer(app);

initWebSocket(server);

server.listen(PORT, async () => {
    try {
        const deposits = await depositModel.getAll();

        startMeasurementSimulator(deposits);
    } catch (error) {
        console.error(
            "Failed to load deposits:",
            error
        );
    }
});