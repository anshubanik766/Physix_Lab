export function applyElectricForces(engine) {
    const { Composite, Body } = Matter;

    const bodies = Composite.allBodies(engine.world);

    for (let i = 0; i < bodies.length; i++) {
        for (let j = i + 1; j < bodies.length; j++) {
            const a = bodies[i];
            const b = bodies[j];

            if (!a.charge || !b.charge) continue;
            if (a.isStatic || b.isStatic) continue;

            const dx = b.position.x - a.position.x;
            const dy = b.position.y - a.position.y;

            const distSq = dx * dx + dy * dy;

            if (distSq < 1) continue;

            const force = 0.00005 * (a.charge * b.charge) / distSq;

            Body.applyForce(a, a.position, {
                x: force * dx,
                y: force * dy
            });

            Body.applyForce(b, b.position, {
                x: -force * dx,
                y: -force * dy
            });
        }
    }
}