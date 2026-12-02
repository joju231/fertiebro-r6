import { useEffect } from "react";

const useTankWebSocket = (onMeasurement) => {
    useEffect(() => {
        const socket = new WebSocket(
            import.meta.env.VITE_WS_URL ||
            "ws://localhost:3000"
        );

        socket.onmessage = (event) => {
            try {
                const data = JSON.parse(event.data);

                onMeasurement(data);
            } catch (error) {
                console.error(
                    "Invalid WebSocket message",
                    error
                );
            }
        };

        socket.onerror = (error) => {
            console.error(
                "WebSocket error:",
                error
            );
        };

        return () => {
            socket.close();
        };
    }, [onMeasurement]);
};

export default useTankWebSocket;