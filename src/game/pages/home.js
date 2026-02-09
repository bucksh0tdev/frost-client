import React, { useEffect, useState } from 'react';
import { FaBitcoin } from 'react-icons/fa';
import { useGame } from '../../utils/game';
import { format } from '../../utils/utils';
import toast from 'react-hot-toast';

const Home = () => {
  var { game, setGame } = useGame();
  const [lastTap, setlastTap] = useState(false);

  const tapCreate = (e) => {
    setlastTap(new Date().getTime());
    const plusone = document.createElement("div");
    plusone.className = "plusone";
    plusone.style.left = `${e?.clientX}px`;
    plusone.style.top = `${e?.clientY}px`;
    plusone.innerText = `+${game?.user?.clicker}`;
    document.body.appendChild(plusone);
    setGame((old) => ({ ...old, user: { ...game?.user, price: Number(game?.user?.price + Number(game?.user?.clicker)) } }))
    setTimeout(() => {
      plusone.remove();
    }, 1000);
  }

  const tap = (e) => {
    if (e?.touches && e?.touches.length > 0) {
      const numTouches = e?.touches.length;
      for (let i = 0; i < numTouches; i++) {
        tapCreate(e?.touches[i])
      }
    } else {
      tapCreate(e);
    }
  };

  return (
    <>
        <div className={`${game?.page != 0 && "hidden"} flex items-center justify-center flex flex-col items-center justify-center mb-2`}>
          <div className={`${game?.page != 0 && "hidden"} flex text-center text-[khaki] mt-4`}>
            <span className="mr-2 text-4xl text-yellow-400"><FaBitcoin /></span>
            <span className="text-3xl font-bold">{format(game?.user?.price || "0", 2)}</span>
          </div>
          {lastTap && (lastTap + 1000) > new Date().getTime() && (
            <style jsx global>{`
              body {
                overflow: hidden;
              }
            `}</style>
          )}

          {lastTap && (lastTap + 1000) > new Date().getTime() ? (
            <button onTouchStart={(e) => tap(e)} style={{ background: `linear-gradient(#131219, #131219) padding-box, linear-gradient(var(--angle), #070707, orange) border-box` }} className="clicker mt-8 p-4">
              <img className="w-60 pointer-events-none" src="/libs/frost.png" />
            </button>
          ) : (
            <button onTouchStart={(e) => tap(e)} style={{ background: "linear-gradient(#131219, #131219) padding-box, linear-gradient(var(--angle), #070707, #687aff) border-box" }} className="clicker mt-8 p-4">
              <img className="w-60 pointer-events-none" src="/libs/frost.png" />
            </button>
          )}
          

        </div>
    </>
  );
};

export default Home;