import React, { useEffect } from 'react';
import ReactDOM from 'react-dom/client';
import { Toaster } from "react-hot-toast";
import './utils/tailwind.css';
import Frost from './game/Frost.js';
import { Game } from './utils/game.js';

const frost = ReactDOM.createRoot(document.getElementById("frost"));
frost.render(
    <Game>
      <Frost />
      <Toaster toastOptions={{
        duration: 5000,
        style: {
          backgroundColor: "rgb(21, 21, 21)",
          color: "white",
          fontSize: "14px"
        }
        }} position="top-right" />
    </Game>
);