import React from 'react';
import { useGame } from '../../utils/game';
import { format } from '../../utils/utils';

const Upgrade = () => {
    var { game, send } = useGame();

    const calcPrice = (item, nextlevel) => {
        if (item === "clicker") {
            return nextlevel == 2 ? 10000 : nextlevel == 3 ? 25000 : nextlevel == 4 ? 50000 : nextlevel == 5 ? 100000 : nextlevel == 6 ? 250000 : nextlevel * 100000
        } else if (item === "autoclicker") {
            return nextlevel == 1 ? 20000 : nextlevel == 2 ? 80000 : nextlevel == 3 ? 160000 : nextlevel == 4 ? 240000 : nextlevel == 5 ? 320000 : nextlevel == 6 ? 410000 : nextlevel * 100000
        }
    };

    return (
        <>
            <div className={`${game?.page !== 1 && "hidden"} flex flex-col items-center text-[khaki] mt-8 mb-2 mx-8`}>
                <div className="w-full w-[20rem] space-y-4">

                    <div className="grid items-center bg-gray-800 rounded-lg shadow-lg text-center">
                        <div style={{ padding: "1rem 1rem 0rem 1rem" }} className="flex justify-between">
                            <div className="text-lg font-semibold">Tıklama ({game?.user?.clicker || 0}/20)</div>
                        </div>
                        <div className="bg-gray-800 border-b border-gray-700 p-4">
                            <ul className="list-disc list-inside text-gray-400 text-sm space-y-2">
                                <li>Tıklama' ya verilen ödül artar.</li>
                                <li>Seviye arttıkça kaç defa tıklayacağı artar.</li>
                            </ul>
                            <button onClick={() => send({ type: "upgrade", user: game?.user, item: String("clicker") })} className="mt-2 w-full bg-blue-500 hover:bg-blue-600 text-white py-2 px-4 rounded-full transition duration-300">Geliştir</button>
                        </div>
                        
                        <div style={{ fontSize: "12px" }} className="text-gray-400 text-center mb-4 mt-2">{format(calcPrice("clicker", game?.user?.clicker + 1))} Karşılığında geliştirmeyi satın alabilirsiniz.</div>
                    </div>
                    <div className="grid items-center bg-gray-800 rounded-lg shadow-lg text-center">
                        <div style={{ padding: "1rem 1rem 0rem 1rem" }} className="flex justify-between">
                            <div className="text-lg font-semibold">Otomatik Tıklama ({game?.user?.autoClicker || 0}/20)</div>
                        </div>
                        <div className="bg-gray-800 border-b border-gray-700 p-4">
                            <ul className="list-disc list-inside text-gray-400 text-sm space-y-2">
                                <li>Her 1 saniye için sizin yerinize tıklar.</li>
                                <li>Seviye arttıkça saniyede kaç defa tıklayacağı artar.</li>
                                <li>Oyunda olmasanız bile çalışır.</li>
                            </ul>
                            <button onClick={() => send({ type: "upgrade", user: game?.user, item: String("autoclicker") })} className="mt-2 w-full bg-blue-500 hover:bg-blue-600 text-white py-2 px-4 rounded-full transition duration-300">Geliştir</button>
                        </div>

                        <div style={{ fontSize: "12px" }} className="text-gray-400 text-center mb-4 mt-2">{format(calcPrice("autoclicker", game?.user?.autoClicker + 1))} Karşılığında geliştirmeyi satın alabilirsiniz.</div>
                    </div>

                </div>
            </div>
        </>
    );
};

export default Upgrade;