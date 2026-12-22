import { Circle, Transform } from "./components.ts";
import WorldManager from "./worldManager.ts";

const worldManager = new WorldManager();

export function newWorld(): void {
	const id = worldManager.newWorld();
	worldManager.setActiveWorld(id);
}

export function addCircle(x: number, y: number, radius: number = 1): number {
	const world = worldManager.getActiveWorld();
	const e = world.addEntity();
	world.addComponent(e, Transform, { x, y });
	world.addComponent(e, Circle, { radius });
	return e;
}
