import "./style.css";

import { startGameLoop } from "./game/game-loop";

import {
  getGameElements,
  observeCanvas,
  pressStart,
  enterFullscreen,
} from "atari-monk-engine";

async function main(): Promise<void> {
  const { canvas, container } = getGameElements();
  const ctx = canvas.getContext("2d");

  if (!ctx) return;

  await enterFullscreen(container);

  observeCanvas(canvas, (dimensions) => {
    console.log("Canvas resized:", dimensions);
  });

  console.log("Game is starting");

  startGameLoop(canvas, ctx);
}

pressStart({ main });
