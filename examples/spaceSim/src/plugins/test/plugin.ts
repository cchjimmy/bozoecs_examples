import { getContext } from "app";
import type { AppPlugin } from "app";

export default class TestPlug implements AppPlugin {
  private _frame = -1;
  private _update(ctx: CanvasRenderingContext2D, canvas: HTMLCanvasElement) {
    ctx.fillStyle = "red";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    this._frame = requestAnimationFrame(() => this._update(ctx, canvas));
  }
  run() {
    const ctx = getContext("2d");
    const canvas = ctx.canvas;
    this._update(ctx, canvas);
  }
  end() {
    cancelAnimationFrame(this._frame);
  }
}
