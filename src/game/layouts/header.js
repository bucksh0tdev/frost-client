import { FaBitcoin, FaStar } from "react-icons/fa";
import { useGame } from "../../utils/game";
import { FaRankingStar, FaTicket } from "react-icons/fa6";
import toast from "react-hot-toast";
import { format } from "../../utils/utils";

const Header = () => {
    const { game, setGame } = useGame();

    return (
        <div className="w-full min-w-full bg-gray-800 rounded-[2rem] shadow-lg p-4 mt-4">

            <div className="flex justify-between mb-4">
                <div className="flex items-center">
                    <img onClick={() => toast.error("Fotoğraf Değiştirilemez!")} onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = "/libs/user.png";
                    }} src={game?.user?.avatar == "none" ? "/libs/user.png" : game?.user?.avatar } alt="User Avatar" className="w-16 h-16 rounded-full mr-4" />
                    <div className="flex flex-col">
                        <h2 className="text-xl font-bold">{game?.user?.username}</h2>
                        <span onClick={() => setGame(old => ({ ...old, page: 3 }))} className="text-md font-bold text-gray-400">#{format(game?.user?.sort, 2)}</span>
                    </div>
                </div>

                <div onClick={() => toast.error("Frost Coin Hakkında Bilgi Almak İçin Topluluğa Katıl!")} className="flex items-center justify-center">
                    <div className="flex bg-gray-700 rounded-full p-2 items-center">
                        <span className="text-xl font-bold mr-2 ml-2 text-[khaki]">{format(game?.user?.price)}</span>
                        <FaBitcoin size={16} className="text-yellow-400" />
                    </div>
                </div>
            </div>

            <div className="flex gap-2">
                <div onClick={() => setGame(old => ({ ...old, page: 3 }))} className="cursor-pointer w-1/3 text-[khaki] bg-gray-700 rounded-lg p-2 text-center flex flex-col items-center">
                    <span className="mb-2 text-4xl"><FaRankingStar /></span>
                    <span>Sıralaman</span>
                </div>
                <div onClick={() => setGame(old => ({ ...old, page: 6 }))} className="cursor-pointer w-1/3 text-[#dc8cc7] bg-gray-700 rounded-lg p-2 text-center flex flex-col items-center">
                    <span className="mb-2 text-4xl"><FaStar /></span>
                    <span>Başarımların</span>
                </div>
                <div onClick={() => setGame(old => ({ ...old, page: 4 }))} className="cursor-pointer w-1/3 text-[#736cb4] bg-gray-700 rounded-lg p-2 text-center flex flex-col items-center">
                    <span className="mb-2 text-4xl"><FaTicket /></span>
                    <span>Kupon Kullan</span>
                </div>
            </div>
        </div>
    )
};

export default Header;