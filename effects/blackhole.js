export function createBlackHole(engine, x, y) {
    const { Composite, Body } = Matter;

    const bodies = Composite.allBodies(engine.world);

    bodies.forEach(body => {
        if (!body.isStatic) {
            const dx = x - body.position.x;
            const dy = y - body.position.y;

            const distance = Math.sqrt(dx * dx + dy * dy);

            const force = 0.0005; // tweak this for strength

            Body.applyForce(body, body.position, {
                x: dx * force,
                y: dy * force
            });
        }
    });
}