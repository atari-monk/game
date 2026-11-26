import {
  createCross,
  rect,
  vector2D,
  createRectObject,
  createBlink,
} from "atari-monk-engine";
import type { GameState } from "./game-state";

export function createGame(
  canvas: HTMLCanvasElement,
  ctx: CanvasRenderingContext2D,
): GameState {
  return {
    canvas,
    ctx,
    dt: 0,
    cross: createCross(rect(vector2D(0, 0), vector2D(100, 100)), {
      color: "yellow",
      lineWidth: 4,
    }),
    border: createRectObject(
      vector2D(0, 0),
      vector2D(770 - 2, 448 - 2),
      undefined,
      { color: "red", lineWidth: 2 },
    ),
    rect: createRectObject(
      vector2D(0, 0),
      vector2D(100, 100),
      { color: "white" },
      undefined,
    ),
    blink: createBlink(),
  };
}
