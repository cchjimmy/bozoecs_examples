import type { AppPlugin } from "../../core/app.ts";
import { updateTime } from "../../core/time.ts";
import time from "./api.ts";

export default class TimePlug implements AppPlugin {
  private _frame = -1;
  private _update() {
    updateTime(time);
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
