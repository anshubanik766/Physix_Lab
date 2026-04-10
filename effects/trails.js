let trails = [];

export function updateTrails(engine) {
    const { Composite } = Matter;

    const bodies = Composite.allBodies(engine.world);

    bodies.forEach(body => {
        if (!body.isStatic) {
            trails.push({
                x: body.position.x,
                y: body.position.y,
                life: 60
            });
        }
    });

    // Fade out
    trails.forEach(t => t.life--);
    trails = trails.filter(t => t.life > 0);
}

export function drawTrails(ctx) {
    trails.forEach(t => {
        const intensity = t.life / 60;

        ctx.beginPath();
        ctx.arc(t.x, t.y, 3, 0, Math.PI * 2);

        ctx.shadowBlur = 15;
        ctx.shadowColor = "#38bdf8";

        ctx.fillStyle = `rgba(56, 189, 248, ${intensity})`;
        ctx.fill();
    });

    ctx.shadowBlur = 0;
}