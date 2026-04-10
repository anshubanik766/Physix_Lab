import { spawnBall, spawnBox } from "../physics/objects.js";
import { explode } from "../effects/explosion.js";
import { createBlackHole } from "../effects/blackhole.js";
import { spawnPendulum } from "../physics/objects.js";
import { spawnDoublePendulum } from "../physics/objects.js";

let blackHoleMode = false;

export function setupControls(world, engine) {
    // Buttons
    document.getElementById("ballBtn").onclick = () => {
        spawnBall(world);
    };

    document.getElementById("boxBtn").onclick = () => {
        spawnBox(world);
    };

    document.getElementById("explodeBtn").onclick = () => {
        explode(engine);
    };

    // Black hole button
    const bhBtn = document.createElement("button");
    bhBtn.innerText = "Black Hole";
    document.querySelector(".panel").appendChild(bhBtn);

    bhBtn.onclick = () => {
        blackHoleMode = !blackHoleMode;
        bhBtn.style.background = blackHoleMode ? "#a78bfa" : "#38bdf8";
    };

    // Click interaction
    window.addEventListener("click", (e) => {
        if (blackHoleMode) {
            createBlackHole(engine, e.clientX, e.clientY);
        }
    });

    // Gravity slider
    document.getElementById("gravitySlider").oninput = (e) => {
        engine.world.gravity.y = parseFloat(e.target.value);
    };

    document.getElementById("pendulumBtn").onclick = () => {
        spawnPendulum(world);
    };

    document.getElementById("doublePendulumBtn").onclick = () => {
        spawnDoublePendulum(world);
    };
}