import { updateBlink } from "atari-monk-engine";
import type { GameState } from "./game-state";

export function updateGame(state: GameState) {
  updateBlink(state.blink, state.dt);
}
