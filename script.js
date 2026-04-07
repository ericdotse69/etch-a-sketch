const container = document.querySelector('#grid-container');

function createGrid(size) {
    // 1. Clear any existing pixels
    container.innerHTML = ''; 

    // 2. Loop to create size * size squares
    for (let i = 0; i < (size * size); i++) {
        const square = document.createElement('div');
        square.classList.add('grid-square');

        // 3. Set the width/height so they fit perfectly in the 600px container
        const squareSize = 600 / size;
        square.style.width = `${squareSize}px`;
        square.style.height = `${squareSize}px`;

        // 4. Add the "Hover" effect (The Drawing Logic)
        square.addEventListener('mouseover', () => {
            square.style.backgroundColor = 'var(--neon-green)';
            square.style.boxShadow = '0 0 8px var(--neon-green)';
        });

        container.appendChild(square);
    }
}

// Initialize a 16x16 grid on load
createGrid(16);

// --- SYSTEM CONTROLS ---

// 1. Remember the current grid size
let currentSize = 16;

// 2. Select the buttons
const resetBtn = document.querySelector('#reset-btn');
const resizeBtn = document.querySelector('#resize-btn');

// 3. The "Clear Screen" Protocol
// This just rebuilds the grid at the exact same size to wipe the colors
resetBtn.addEventListener('click', () => {
    createGrid(currentSize);
});

// 4. The "Set Resolution" Protocol
resizeBtn.addEventListener('click', () => {
    // Ask the user for a new number
    let userInput = prompt("ENTER NEW RESOLUTION (1-100):");
    
    // Convert the string input into an actual integer number
    let newSize = parseInt(userInput);

    // Security Check 1: Did they cancel or type letters instead of numbers?
    if (isNaN(newSize) || newSize <= 0) {
        alert("ERROR: INVALID INPUT. ABORTING SEQUENCE.");
        return; // Stops the function right here
    }

    // Security Check 2: Protect the browser from crashing (Odin Project rule!)
    if (newSize > 100) {
        alert("WARNING: EXCEEDS SAFE MEMORY LIMIT. DEFAULTING TO 100.");
        newSize = 100;
    }

    // Update the memory and execute the build
    currentSize = newSize;
    createGrid(currentSize);
});