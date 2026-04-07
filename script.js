const container = document.querySelector('#grid-container');

function createGrid(size) {
    // 1. Clear any existing pixels
    container.innerHTML = ''; 

   for (let i = 0; i < (size * size); i++) {
        const square = document.createElement('div');
        square.classList.add('grid-square');
        
        // --- NEW: 1. Initialize the pixel's memory to 0 passes ---
        square.dataset.passes = 0;

        const squareSize = 600 / size;
        square.style.width = `${squareSize}px`;
        square.style.height = `${squareSize}px`;

        // Add the "Hover" effect
        square.addEventListener('mouseover', () => {
            
            // --- NEW: 2. Read memory, add 1, and save it back (max 10) ---
            let currentPasses = Number(square.dataset.passes);
            if (currentPasses < 10) {
                currentPasses++;
                square.dataset.passes = currentPasses;
            }

            // --- NEW: 3. Calculate the brightness (1 pass = 0.1, 10 passes = 1.0) ---
            const currentOpacity = currentPasses * 0.1;

            const newColor = getRandomColor(); 
            
            // Apply color, shadow, AND the new opacity
            square.style.backgroundColor = newColor;
            square.style.boxShadow = `0 0 8px ${newColor}`;
            square.style.opacity = currentOpacity; 
        });

        container.appendChild(square);
    }
}

function getRandomColor() {
    // Math.random() picks a decimal. Math.floor rounds it down. 
    // * 256 ensures we get a number from 0 to 255.
    const r = Math.floor(Math.random() * 256);
    const g = Math.floor(Math.random() * 256);
    const b = Math.floor(Math.random() * 256);
    
    return `rgb(${r}, ${g}, ${b})`;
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