import React from 'react';
import { useGame } from '../../utils/game';
import { format } from '../../utils/utils';

const Coupon = () => {
    var { game, send } = useGame();

    const handleApplyCoupon = () => {
        const couponCode = document.getElementById('coupon-code').value;
        send({ type: "coupon", user: game?.user, code: couponCode });
    };

    return (
        <div className={`${game?.page !== 4 && "hidden"} flex flex-col items-center text-[khaki] mt-8 mb-2 mx-8`}>
            <div className="max-w-[20rem] space-y-4">

                <div className="bg-gray-800 rounded-lg shadow-lg p-4">
                    <h2 className="text-lg font-semibold mb-4 text-center">Kupon Kullan</h2>
                    <div className="flex justify-center mb-4">
                        <input 
                            id="coupon-code" 
                            type="text" 
                            className="bg-gray-700 text-white rounded-l-full py-2 px-4 w-full max-w-xs focus:outline-none" 
                            placeholder="Kupon Kodu" 
                        />
                        <button 
                            onClick={handleApplyCoupon} 
                            className="bg-blue-500 hover:bg-blue-600 text-white py-2 px-4 rounded-r-full transition duration-300">
                            Kullan
                        </button>
                    </div>
                    <p className="text-gray-400 text-sm text-center">Kodları topluluğumuzdan bulabilirsin!</p>
                </div>
            </div>
        </div>
    );
};

export default Coupon;
