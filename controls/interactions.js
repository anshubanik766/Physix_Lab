export function setupMouse(engine, render) {
    const { Mouse, MouseConstraint, World } = Matter;

    const mouse = Mouse.create(render.canvas);

    const mouseConstraint = MouseConstraint.create(engine, {
        mouse: mouse,
        constraint: {
            stiffness: 0.9, // strong grip (feels like holding)
            render: { visible: false } // hide drag line
        }
    });

    World.add(engine.world, mouseConstraint);
}