export function initWebGL(): WebGLRenderingContext {
	let canvas = document.querySelector("canvas");
	if (canvas == undefined) {
		canvas = new HTMLCanvasElement();
		document.body.append(canvas);
	}
	const ctx = canvas.getContext("webgl");
	if (ctx == undefined) throw new Error("Cannot initialize WebGL rendering context.")
	return ctx;
}

export function setupShaderMod(ctx: WebGLRenderingContext): void {
}
