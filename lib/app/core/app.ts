export type AppPlugin = { run: () => void; end: () => void };

export class App {
  private _plugins: Set<AppPlugin> = new Set();

  addPlugin(plug: AppPlugin): void {
    this._plugins.add(plug);
    plug.run();
  }

  removePlugin(plug: AppPlugin): void {
    if (!this._plugins.delete(plug)) return;
    plug.end();
  }
}
