const toBool = (value, fallback = false) => {
    if (value === undefined || value === null || value === "") return fallback;
    return String(value).toLowerCase() === "true";
};

const isDev = process.env.NODE_ENV !== "production";

module.exports = {
    api: process.env.REACT_APP_API_URL || "http://127.0.0.1:3001",
    websocket: process.env.REACT_APP_WS_URL || "ws://127.0.0.1:3001/websocket",
    devwebsocket: process.env.REACT_APP_WS_DEV_URL || "ws://127.0.0.1:3001/websocket",
    bot: process.env.REACT_APP_TELEGRAM_BOT_URL || "https://t.me/YOUR_BOT/game",
    dev: toBool(process.env.REACT_APP_DEV, isDev),
    secret: process.env.REACT_APP_SHARED_SECRET || ""
};
