import type { AppPlugin } from "../../core/app.ts";
import { setUpCanvas } from "../../core/canvas.ts";

export default class Canvas2DPlug implements AppPlugin {
  run() {
    setUpCanvas();
  }
  end() {
  }
}
