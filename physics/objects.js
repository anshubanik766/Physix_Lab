export function spawnBall(world) {
    const { Bodies, World } = Matter;

    const ball = Bodies.circle(
        Math.random() * window.innerWidth,
        50,
        20,
        {
            restitution: 0.9,
            collisionFilter: { category: 0x0001 }
        }
    );

    World.add(world, ball);
}

export function spawnBox(world) {
    const { Bodies, World } = Matter;

    const box = Bodies.rectangle(
        Math.random() * window.innerWidth,
        50,
        40,
        40,
        {
            collisionFilter: { category: 0x0001 }
        }
    );

    World.add(world, box);
}

export function spawnPendulum(world) {
    const { Bodies, World, Constraint } = Matter;

    const anchor = { x: window.innerWidth / 2, y: 100 };

    const bob = Bodies.circle(anchor.x, anchor.y + 200, 20, {
        restitution: 0.95,
        collisionFilter: { category: 0x0001 }
    });

    const string = Constraint.create({
        pointA: anchor,
        bodyB: bob,
        length: 200,
        stiffness: 0.9
    });

    const anchorBody = Bodies.circle(anchor.x, anchor.y, 5, {
        isStatic: true,
        render: { fillStyle: "#ffffff" }
    });

    World.add(world, [anchorBody, bob, string]);
}

export function spawnDoublePendulum(world) {
    const { Bodies, World, Constraint, Body } = Matter;

    const anchor = { x: window.innerWidth / 2, y: 100 };

    const bob1 = Bodies.circle(anchor.x, anchor.y + 150, 15, {
        restitution: 0.95,
        collisionFilter: { category: 0x0001 }
    });

    const bob2 = Bodies.circle(anchor.x, anchor.y + 300, 15, {
        restitution: 0.95,
        collisionFilter: { category: 0x0001 }
    });

    const string1 = Constraint.create({
        pointA: anchor,
        bodyB: bob1,
        length: 150,
        stiffness: 0.9
    });

    const string2 = Constraint.create({
        bodyA: bob1,
        bodyB: bob2,
        length: 150,
        stiffness: 0.9
    });

    const anchorBody = Bodies.circle(anchor.x, anchor.y, 5, {
        isStatic: true,
        render: { fillStyle: "#ffffff" }
    });

    // Small push for natural motion
    Body.applyForce(bob2, bob2.position, { x: 0.02, y: 0 });

    World.add(world, [anchorBody, bob1, bob2, string1, string2]);
}