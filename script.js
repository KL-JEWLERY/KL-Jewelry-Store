// Function to create floating sparkles
function createSparkle() {
    const container = document.getElementById('sparkleContainer');
    const sparkle = document.createElement('div');

    sparkle.classList.add('sparkle');

    // Random horizontal position
    sparkle.style.left = Math.random() * 100 + 'vw';

    // Random size
    const size = Math.random() * 5 + 2 + 'px';
    sparkle.style.width = size;
    sparkle.style.height = size;

    // Random animation duration
    sparkle.style.animationDuration = Math.random() * 3 + 3 + 's';

    container.appendChild(sparkle);

    // Remove sparkle after animation to keep DOM clean
    setTimeout(() => {
        sparkle.remove();
    }, 5000);
}

// Create sparkles every 300 milliseconds
setInterval(createSparkle, 300);