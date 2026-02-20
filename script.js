const wheel = document.getElementById("wheel");
const result = document.getElementById("result");

const options = [
    "🎬 Movie Date",
    "🌸 Glow Garden Date",
    "🤸 Trampoline Date",
    "🛕 Temple Date",
    "🌊 Pondicherry Date"
];

let spinning = false;

function spin() {

    if (spinning) return;
    spinning = true;

    const sliceAngle = 360 / options.length;
    const glowIndex = 1; // 👈 Glow Garden position (2nd item)
    const spins = 6 * 360;

    const finalAngle =
        spins + (360 - (glowIndex * sliceAngle) - sliceAngle / 2);

    wheel.style.transform = `rotate(${finalAngle}deg)`;

    setTimeout(() => {

        result.innerHTML = `
            💖 🌸 Glow Garden Date 💖 <br>
            You officially won the most romantic option 😘<br>
            If u take me i will give you kiss as a reward
        `;

        confetti({
            particleCount: 200,
            spread: 100,
            origin: { y: 0.6 }
        });

        // Redirect after 3 seconds
        setTimeout(() => {
            window.location.href = "certificate.html";
        }, 8000);

    }, 6000);
  document.addEventListener("click", function () {

    const music = document.getElementById("bgMusic");

    // Fullscreen
    if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen().catch(err => {});
    }

    // Play music
    music.volume = 0.5; // softer sound
    music.play().catch(err => {});

}, { once: true });
}