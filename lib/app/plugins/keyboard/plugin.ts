import { type AppPlugin } from "../../core/app.ts";
import { updateKeyboard } from "../../core/keys.ts";
import keyboard from "./api.ts";

export default class KeyPlug implements AppPlugin {
  private _animFrame = -1;
  private _update() {
    updateKeyboard(keyboard);
    this._animFrame = requestAnimationFrame(this._update);
  }
  run() {
    this._update();
  }
  end() {
    cancelAnimationFrame(this._animFrame);
  }
}
