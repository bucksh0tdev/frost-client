import React, { useEffect } from 'react';
import { useGame } from '../../utils/game';
import { FaBitcoin, FaStar } from 'react-icons/fa';
import { FaBullseye } from 'react-icons/fa6';

const Achievements = () => {
    const { game, setGame, send } = useGame();

    useEffect(() => {
        if (game?.page === 6) {
            setGame((old) => ({ ...old, achievements: "loading" }));
            send({ type: "achievements", user: game?.user });
        }
    }, [game?.page]);

    const achievementTitles = {
        1: "5k'ya Ulaştın!",
        2: "10k'ya Ulaştın!",
        3: "25k'ya Ulaştın!",
        4: "50k'ya Ulaştın!",
        5: "100k'ya Ulaştın!",
        6: "250k'ya Ulaştın!"
    };

    return (
        <div className={`${game?.page !== 6 && "hidden"} flex flex-col items-center text-[khaki] mt-2 mb-2 mx-8`}>
            <div className="w-full w-[20rem] space-y-4">
                {game?.achievements === "loading" ? (
                    <div className="flex flex-col justify-center items-center h-full w-full mt-32">
                        <div className="loader ease-linear rounded-full border-4 border-t-4 border-gray-200 h-12 w-12 mb-4"></div>
                        <h2 className="text-center text-white text-xl font-semibold">Yükleniyor...</h2>
                    </div>
                ) : !Array.isArray(game?.achievements) || game?.achievements.length === 0 ? (
                    <div className="flex flex-col justify-center items-center h-full w-full mt-32">
                        <h2 className="text-center text-white text-xl font-semibold">Hiç başarımın yok!</h2>
                    </div>
                ) : (Array.isArray(game?.achievements) || game?.achievements.length > 0) && (
                    game?.achievements.sort((x, y) => y?.type - x?.type).map((achievement, i) => (
                        <div key={i} className="grid grid-cols-2 items-center bg-gray-800 rounded-lg shadow-lg text-center py-4 px-6 mb-4">
                            <div className="flex items-center">
                                <FaStar className="w-8 h-8 rounded-full mr-4 text-green-300" />
                            </div>
                            <div className="flex items-center justify-end text-lg font-semibold">
                                <div className="text-lg font-semibold">{achievementTitles[achievement?.type]}</div>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};

export default Achievements;