export function initEngine() {
    const { Engine, Render, Runner, Events } = Matter;

    const engine = Engine.create();
    const world = engine.world;

    const render = Render.create({
        element: document.body,
        canvas: document.getElementById("world"),
        engine: engine,
        options: {
            width: window.innerWidth,
            height: window.innerHeight,
            wireframes: false,
            background: "#0f172a"
        }
    });

    Render.run(render);
    Runner.run(Runner.create(), engine);

    // IMPORT TRAILS
    import("../effects/trails.js").then(({ updateTrails, drawTrails }) => {
        Events.on(render, "afterRender", () => {
            const ctx = render.context;

            updateTrails(engine);
            drawTrails(ctx);
        });
    });

    return { engine, world, render };
}

