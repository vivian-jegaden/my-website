document.addEventListener('DOMContentLoaded', function() {
    const landingDiv = document.getElementById('background');
    const glowPointsContainer = landingDiv.querySelector('.glow-points');
    const gridSize = 50; // Adjusted gridSize for larger cells
    const points = [];
    const width = window.innerWidth;
    const height = window.innerHeight;

    // Create glow points
    for (let x = 0; x < width; x += gridSize) {
        for (let y = 0; y < height; y += gridSize) {
            const glowPoint = document.createElement('div');
            glowPoint.classList.add('glow-point');
            glowPoint.style.left = `${x-1.5}px`;
            glowPoint.style.top = `${y-1.5}px`;
            glowPointsContainer.appendChild(glowPoint);
            points.push({ element: glowPoint, originalX: x, originalY: y });
        }
    }
});

