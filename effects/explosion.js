export function explode(engine) {
    const { Composite, Body } = Matter;

    const bodies = Composite.allBodies(engine.world);

    const centerX = window.innerWidth / 2;
    const centerY = window.innerHeight / 2;

    bodies.forEach(body => {
        if (!body.isStatic) {
            const dx = body.position.x - centerX;
            const dy = body.position.y - centerY;

            const force = 0.02;

            Body.applyForce(body, body.position, {
                x: dx * force,
                y: dy * force
            });
        }
    });
}