import config from "../../config";

const Mobile = ({ platform }) => {
    const botHandleMatch = String(config.bot || "").match(/t\.me\/([^/]+)/i);
    const botHandle = botHandleMatch ? `@${botHandleMatch[1]}` : String(config.bot || "");
    return (
        <div className="bg-black min-h-screen text-center">
            <div className="flex flex-col items-center justify-center h-screen">
                <h1 className="text-3xl font-bold text-white">Play on your mobile.</h1>
                <a href={config.bot}><img src="/libs/qr.png" alt="frost" className="mt-5 rounded-lg" /></a>
                <h1 className="mt-5 text-3xl font-bold text-white">{botHandle}</h1>
                <p className="mt-5 text-white">{(platform || "Unkown") + " 6.0"}</p>
            </div>
      </div>
    )
};

export default Mobile;
