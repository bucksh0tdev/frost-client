import axios from "axios";
import React, { useState, createContext, useContext, useEffect, useRef } from "react";
import { NextCryptr } from "next-cryptr";
import {Buffer} from 'buffer';
import config from "../config.js";
import useWebSocket, { ReadyState } from 'react-use-websocket';
import toast from "react-hot-toast";

const gameContext = createContext();

const Game = ({ children }) => {
    const [game, setGame] = useState({
        status: "connecting",
        page: 0,
        user: null,
        interval: null,
        sorting: [],
        achievements: [],
        mining: false
    });
    const gameRef = useRef(game);
    const { sendMessage, lastMessage, readyState } = useWebSocket((config.dev) ? config.devwebsocket : config.websocket, {
        shouldReconnect: () => true,
        reconnectAttempts: 9999,
        reconnectInterval: 2000
    });

    useEffect(() => {
        gameRef.current = game;
    }, [game]);

    useEffect(() => {
        if(readyState == ReadyState.OPEN && game?.status == "connecting") {
            send({
                type: "login",
                data: (window?.Telegram?.WebApp?.initDataUnsafe?.user) ? { ...window?.Telegram?.WebApp?.initDataUnsafe?.user, invite: (window?.Telegram?.WebApp?.initDataUnsafe?.start_param || null) } : (config?.dev) ? { id: 7475330202, first_name: "TheYork" } : null
            });
        } else if(readyState == ReadyState.CLOSED) {
            clearInterval(game?.interval);
            if(game?.status !== "mobile" && game?.status !== "error")
                setGame(old => ({
                    status: "connecting",
                    page: 0,
                    user: null,
                    interval: null,
                    sorting: [],
                    achievements: [],
                    mining: false
                }));
        }
    }, [readyState]);

    const interval = () => {
        send({
            type: "ping",
            user: gameRef?.current?.user
        });
    }

    useEffect(() => {
        if (game.status === "connected") {
            const getInterval = setInterval(() => {
                interval();
            }, 5000);
            setGame((old) => ({ ...old, interval: getInterval, mining: true }));
            return () => {
                clearInterval(getInterval);
                setGame((old) => ({ ...old, mining: false }));
            }
        }
    }, [game.status]);

    const messageRunner = async(data) => {
        try {
            let parsed = JSON.parse(data);
            if(config.dev) console.log(parsed);
            if(parsed?.code == 301 || parsed?.code == 303 || parsed?.code == 304) {
                setGame(old => ({ ...old, status: "error" }));
            } else if(parsed?.code == 302) {
                setGame(old => ({ ...old, status: "mobile" }));
            } else if(parsed?.code == 305) {
                setGame(old => ({ ...old, user: { ...parsed?.user, price: (parsed?.force) ? parsed?.user?.price : game?.user?.price } }));
            } else if(parsed?.code == 306) {
                setGame(old => ({ ...old, sorting: parsed?.users || [] }));
            } else if(parsed?.code == 307) {
                setGame(old => ({ ...old, achievements: parsed?.achievements || [] }));
            } else if(parsed?.code == 999) {
                toast[parsed?.type](parsed?.message)
            } else if(parsed?.code == 200 && parsed?.user) {
                setGame(old => ({ ...old, status: "connected", user: parsed?.user }));
            }
        } catch(err) {
            return false;
        }
    }

    useEffect(() => {
        if(!lastMessage?.data) return;
        messageRunner(lastMessage?.data)
    }, [lastMessage])

    const send = async(dataG) => {
        if(config.dev) console.log(dataG)
        if(gameRef?.current?.status != "connected" && gameRef?.current?.status != "connecting") return;
        var data = {
            date: new Date().getTime(),
            ...dataG
        };
        var encrypted;
        try {
            let cipherCreate = new NextCryptr({
                secret: Buffer.from(config.secret).toString("base64")
            });
    
            encrypted = await cipherCreate.encryptString(String(JSON.stringify(data)));
        } catch (err) {
            encrypted = false;
        }
        if(encrypted)
        await sendMessage(encrypted);
    }

    const authContextValue = {
        game,
        setGame,
        send
    };
    
    return (
        <gameContext.Provider value={authContextValue}>
            {children}
        </gameContext.Provider>
    );

}

const useGame = () => {
    const context = useContext(gameContext);
    if (!context) {
      throw new Error("Problem 101");
    }
    return context;
  };
  
export { Game, useGame };