import {
  applyCartesianTransform,
  renderCross,
  renderRectObject,
} from "atari-monk-engine";
import type { GameState } from "./game-state";

export function renderGame(state: GameState) {
  const { canvas, ctx, cross, border, rect, blink } = state;

  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  applyCartesianTransform(ctx, 770, 448);

  renderCross(ctx, cross);
  renderRectObject(ctx, border);
  renderRectObject(ctx, rect, blink);
}
