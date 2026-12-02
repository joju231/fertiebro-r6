const WebSocket = require("ws");

let wss;

const initWebSocket = (server) => {
    wss = new WebSocket.Server({
        server,
    });

    wss.on("connection", (socket) => {
        socket.send(
            JSON.stringify({
                type: "connection",
                message: "Connected to tank monitoring server",
            })
        );
    });
};

const broadcast = (data) => {
    if (!wss) {
        return;
    }

    const message = JSON.stringify(data);

    wss.clients.forEach((client) => {
        if (client.readyState === WebSocket.OPEN) {
            client.send(message);
        }
    });
};

module.exports = {
    initWebSocket,
    broadcast,
};