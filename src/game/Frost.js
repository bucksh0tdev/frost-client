import { isMobile } from "react-device-detect";
import Home from "./pages/home.js";
import { useGame } from "../utils/game.js";
import config from "../config.js";
import Loader from "./layouts/loader.js";
import Mobile from "./layouts/mobile.js";
import Error from "./layouts/error.js";
import { useEffect, useState } from "react";
import OnImagesLoaded from 'react-on-images-loaded';
import Upgrade from "./pages/upgrade.js";
import Sorting from "./pages/sorting.js";
import Footer from "./layouts/footer.js";
import Header from "./layouts/header.js";
import Coupon from "./pages/coupon.js";
import Friends from "./pages/friends.js";
import Telegram from "./pages/telegram.js";
import Achievements from "./pages/achievements.js";
import Payout from "./pages/payout.js";
import toast, { useToasterStore } from "react-hot-toast";

const Frost = () => {
  const [loaded, setLoaded] = useState(false);
  const { game, setGame } = useGame();
  const [isLandscape, setIsLandscape] = useState(false);
  const { toasts } = useToasterStore();

  useEffect(() => {
    const handleOrientationChange = () => {
      if (window.matchMedia("(orientation: landscape)").matches) {
        setIsLandscape(true);
      } else {
        setIsLandscape(false);
      }
    };

    window.addEventListener('resize', handleOrientationChange);

    handleOrientationChange();

    return () => window.removeEventListener('resize', handleOrientationChange);
  }, []);

  useEffect(() => {
    toasts
      .filter((tt) => tt.visible)
      .filter((_, i) => i >= 3)
      .forEach((tt) => toast.dismiss(tt.id));
  }, [toasts]);

  return (
    isLandscape ?
      <div className="bg-black min-h-screen text-center">
        <div className="flex flex-col items-center justify-center h-screen">
            <h1 className="text-3xl font-bold text-white">Telefonu Dik Konumda Kullanınız!</h1>
        </div>
      </div>
    :
    game?.status == "mobile" || (game?.user && game?.user?.type != 3 && !isMobile) ?
      <>
        {!loaded && <Loader />}
        <OnImagesLoaded
          onLoaded={() => setLoaded(true)}
          onTimeout={() => setLoaded(true)}
          timeout={7000}
        >
          <div className={`${!loaded && "hidden"}`}>
            <Mobile platform={window?.Telegram?.WebApp?.platform} />
          </div>
        </OnImagesLoaded>
      </>
    :
    game?.status == "connecting" ? 
      <Loader />
    :
    game?.status == "connected" ?
      <>
        {!loaded && <Loader />}
        <OnImagesLoaded
          onLoaded={() => setLoaded(true)}
          onTimeout={() => setLoaded(true)}
          timeout={7000}
        >
          <div className={`${!loaded && "hidden"} min-h-screen bg-gray-900 text-white flex flex-col items-center`}>
            <main style={{ minHeight: "calc(100vh - 80px)", width: "100%" }}>
              <Header />
              <Home />
              <Upgrade />
              <Sorting />
              <Payout />
              <Coupon />
              <Friends />
              <Achievements />
              <Telegram />
            </main>
            <Footer />
          </div>
        </OnImagesLoaded>
      </>
    :
    <Error />
  );
};

export default Frost;