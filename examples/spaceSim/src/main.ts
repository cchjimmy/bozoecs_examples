import { App, Canvas2DPlug } from "app";
import TestPlug from "./plugins/test/plugin.ts";
const app = new App();
app.addPlugin(new Canvas2DPlug());
app.addPlugin(new TestPlug());
