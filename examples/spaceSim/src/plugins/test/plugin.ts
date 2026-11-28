import { getContext } from "app";
import type { AppPlugin } from "app";

// const ctx = getContext("2d");
// const canvas = ctx.canvas;

export default class TestPlug implements AppPlugin {
  private _frame = -1;
  private _update() {
    // ctx.fillStyle = "red";
    // ctx.fillRect(0, 0, canvas.width, canvas.height);
    this._frame = requestAnimationFrame(this._update);
  }
  run() {
    document.body.style.outline = "1px solid green";
    // this._update();
  }
  end() {
    cancelAnimationFrame(this._frame);
  }
}
