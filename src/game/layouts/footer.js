import { FaBullseye, FaHome, FaLevelUpAlt, FaPaypal, FaUserFriends } from "react-icons/fa";
import { useGame } from "../../utils/game";
import { FaMoneyBillTransfer } from "react-icons/fa6";

const Footer = () => {
    const { game, setGame, error } = useGame();

    return (
        <footer className="relative max-h-[80px] bottom-0 w-full flex justify-around bg-gray-800 p-4 rounded-t-[3rem] max-h-[5rem]">
            <button
                onClick={() => setGame(old => ({ ...old, page: 0 }))}
                className={`${game?.page === 0 ? "text-yellow-400" : "text-gray-400"} flex flex-col items-center`}
            >
                <FaHome size={24} />
                <span className="text-sm mt-1">Ana Sayfa</span>
            </button>
            <button
                onClick={() => setGame(old => ({ ...old, page: 1 }))}
                className={`${game?.page === 1 ? "text-yellow-400" : "text-gray-400"} flex flex-col items-center`}
            >
                <FaLevelUpAlt size={24} />
                <span className="text-sm mt-1">Geliştir</span>
            </button>
            <button
                onClick={() => setGame(old => ({ ...old, page: 5 }))}
                className={`${game?.page === 5 ? "text-yellow-400" : "text-gray-400"} flex flex-col items-center`}
            >
                <FaUserFriends size={24} />
                <span className="text-sm mt-1">Arkadaşlar</span>
            </button>
            <button
                onClick={() => setGame(old => ({ ...old, page: 2 }))}
                className={`${game?.page === 2 ? "text-yellow-400" : "text-gray-400"} flex flex-col items-center`}
            >
                <FaMoneyBillTransfer size={24} />
                <span className="text-sm mt-1">Çek</span>
            </button>
        </footer>
    );
};

export default Footer;
