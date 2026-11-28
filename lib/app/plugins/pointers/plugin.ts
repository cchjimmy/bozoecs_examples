import { AppPlugin } from "../../core/app.ts";
import { updatePointers } from "../../core/pointers.ts";
import pointers from "./api.ts";

export default class PointerPlug implements AppPlugin {
  private _frame = -1;
  private _update() {
    updatePointers(pointers);
    this._frame = requestAnimationFrame(this._update);
    this._update();
  }
  run() {
    this._update();
  }
  end() {
    cancelAnimationFrame(this._frame);
  }
}
