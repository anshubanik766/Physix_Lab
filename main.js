import { initEngine } from "./physics/engine.js";
import { createWorld } from "./physics/world.js";
import { setupControls } from "./controls/ui.js";
import { setupMouse } from "./controls/interactions.js";

const { engine, world, render } = initEngine();

createWorld(world);
setupControls(world, engine);
setupMouse(engine, render);