import { create, start } from "atari-monk-engine";
import { createGame } from "./create-game";
import { renderGame } from "./render-game";
import { updateGame } from "./update-game";

export function startGameLoop(
  canvas: HTMLCanvasElement,
  ctx: CanvasRenderingContext2D,
): void {
  const state = createGame(canvas, ctx);

  const loop = create(
    (dt: number): void => {
      state.dt = dt;
      updateGame(state);
    },
    (): void => {
      renderGame(state);
    },
  );

  start(loop);
}
