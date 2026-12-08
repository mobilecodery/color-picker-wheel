document.addEventListener('DOMContentLoaded', () => {
    const canvas = document.getElementById('colorSpinner');
    const ctx = canvas.getContext('2d');
    const spinButton = document.getElementById('spinButton');
    const totalSegments = 30;
    const segmentAngle = (2 * Math.PI) / totalSegments;
    const centerColor = document.getElementById('centerColor');


    let finalColor = '';
    let randomIndex = 0;

    // A curated list of pastel colors with vaporwave vibes
    const pastelColors = [
      "#000080", "#191970", "#50C878", "#228B22", "#800020",
      "#DE3163", "#E0115F", "#008080", "#36454F", "#343434",
      "#E2725B", "#FFDB58", "#B7410E", "#9CAF88", "#808000",
      "#DCAE96", "#E0B0FF", "#708090", "#D2B48C", "#FF7F50",
      "#F4C2C2", "#F8BBD0", "#87CEEB", "#98FF98", "#E6E6FA",
      "#FFFDD0", "#D2D6C0", "#FFFACD", "#00FFFF", "#F5F5F5"
    ];

    function drawSpinner() {
        for (let i = 0; i < totalSegments; i++) {
            ctx.beginPath();
            ctx.arc(125, 125, 125, i * segmentAngle, (i + 1) * segmentAngle);
            ctx.lineTo(125, 125);
            ctx.closePath();
            ctx.fillStyle = pastelColors[i];
            ctx.fill();
            ctx.strokeStyle = '#1a1a2e'; // Dark borders between segments
            ctx.stroke();
        }
    }
    
function spin() {
    if (canvas.classList.contains('spinning')) return;
    canvas.classList.add('spinning');

    // Pick random segment
    const randomIndex = Math.floor(Math.random() * totalSegments);
    const finalColor = pastelColors[randomIndex];

    // Reset first (NO animation)
    canvas.style.transition = 'none';
    canvas.style.transform = 'rotate(0deg)';
    canvas.offsetHeight; // ⬅ FORCE REFLOW (CRITICAL)

    // Spin again
    const rotation = 3600 + (randomIndex * (360 / totalSegments));

    canvas.style.transition =
        'transform 3s cubic-bezier(0.1, 0.7, 0.1, 1)';
    canvas.style.transform = `rotate(${rotation}deg)`;

    setTimeout(() => {
        // Show result in center
        centerColor.style.backgroundColor = finalColor;

        canvas.classList.remove('spinning');
    }, 3000);
}

    drawSpinner();
    spinButton.addEventListener('click', spin);
});