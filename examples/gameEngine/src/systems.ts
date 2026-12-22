import { World } from "BozoECS";
import { Circle, Transform } from "./components.ts";

export function drawShapes(world: World): void {
	world.query({ and: [ Transform ]}).forEach((e) => {
		const t = world.getComponent(e, Transform);
		if (world.hasComponent(e, Circle)) {
			const c = world.getComponent(e, Circle);
		}
	})
}
