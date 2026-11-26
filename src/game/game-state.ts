import type { Cross, RectObject, Blink } from "atari-monk-engine";

export interface GameState {
  ctx: CanvasRenderingContext2D;
  canvas: HTMLCanvasElement;
  dt: number;
  cross: Cross;
  border: RectObject;
  rect: RectObject;
  blink: Blink;
}
