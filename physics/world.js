export function createWorld(world) {
    const { Bodies, World } = Matter;

    const ground = Bodies.rectangle(
        window.innerWidth / 2,
        window.innerHeight - 50,
        window.innerWidth,
        100,
        { isStatic: true }
    );

    World.add(world, ground);
}