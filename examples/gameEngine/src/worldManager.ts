import { systemT, World } from "BozoECS";

export default class WorldManager {
	private _worlds: Map<number, World> = new Map();
	activeWorld: number = -1;

	newWorld(): number {
		const id = Math.random();
		this._worlds.set(id, new World());
		return id;
	}

	updateWorld(systems: systemT[]): void {
		const world = this._worlds.get(this.activeWorld);
		if (world == undefined) return;
		world.update(systems);
	}

	deleteWorld(id: number): void {
		this._worlds.delete(id);
	}

	setActiveWorld(id: number): void {
		this.activeWorld = id;
	}

	getActiveWorld(): World {
		return this.getWorld(this.activeWorld);
	}

	getWorld(id: number): World {
		const world = this._worlds.get(id);
		if (!world) throw new Error(`World id ${id} does not exist.`);
		return world;
	}

	getWorlds(): number[] {
		return this._worlds.keys().toArray();
	}
}
